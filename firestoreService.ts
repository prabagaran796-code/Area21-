import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  Unsubscribe,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  Dish,
  DishBadge,
  DishCategory,
  LocalizedText,
  Order,
  OrderStatus,
  OrderType,
  QuickAddOn,
  TableItem,
  TasteComment,
  TasteTagId,
} from '../types';
import { INITIAL_COMMENTS, INITIAL_DISHES, INITIAL_TABLES } from '../data/initialData';
import { AUTHORIZED_ADMIN_EMAILS, db, handleFirestoreError, OperationType } from '../firebase';

function toMillis(val: unknown): number {
  if (val instanceof Timestamp) {
    return val.toMillis();
  }
  if (typeof val === 'number') {
    return val;
  }
  if (val && typeof val === 'object' && 'toMillis' in val && typeof (val as { toMillis: unknown }).toMillis === 'function') {
    return (val as { toMillis: () => number }).toMillis();
  }
  return Date.now();
}

function clampText(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

function sanitizeId(raw: string, fallbackPrefix: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  return cleaned || `${fallbackPrefix}-${Date.now().toString(36)}`;
}

function sanitizeLocalizedName(text: LocalizedText): LocalizedText {
  const fallbackEn = clampText(text.en || text.ta || text.si || 'Item', 200) || 'Item';
  return {
    en: fallbackEn,
    ta: clampText(text.ta || fallbackEn, 200) || fallbackEn,
    si: clampText(text.si || fallbackEn, 200) || fallbackEn,
  };
}

function sanitizeLocalizedDesc(text: LocalizedText): LocalizedText {
  return {
    en: clampText(text.en || '', 400),
    ta: clampText(text.ta || text.en || '', 400),
    si: clampText(text.si || text.en || '', 400),
  };
}

export function generateUnguessableOrderId(): string {
  const uuid =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}-${Math.random()
          .toString(36)
          .slice(2, 10)}`;
  return `ord-${uuid}`.slice(0, 64);
}

export async function verifyAdminPermission(
  uid: string,
  email: string | null,
  emailVerified: boolean
): Promise<boolean> {
  if (!emailVerified) return false;
  const normalizedEmail = (email || '').toLowerCase().trim();
  if (AUTHORIZED_ADMIN_EMAILS.includes(normalizedEmail)) {
    try {
      const adminRef = doc(db, 'admins', uid);
      const snap = await getDoc(adminRef);
      if (!snap.exists()) {
        await setDoc(adminRef, {
          uid,
          email: normalizedEmail,
          createdAt: serverTimestamp(),
        });
      }
    } catch {
      // Non-blocking: email claim in firestore.rules already grants owner access
    }
    return true;
  }
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

// --- Real-time Subscriptions ---

export function subscribeDishes(
  onData: (dishes: Dish[]) => void,
  onError: (err: Error) => void
): Unsubscribe {
  const path = 'dishes';
  const q = query(collection(db, path), orderBy('createdAt', 'asc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: Dish[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          category: data.category === 'snacks' ? 'snacks' : 'main',
          ...(data.badge === 'chefs_pick' || data.badge === 'popular'
            ? { badge: data.badge as DishBadge }
            : {}),
          name: data.name as LocalizedText,
          description: data.description as LocalizedText,
          price: Number(data.price) || 0,
          image: typeof data.image === 'string' ? data.image : '',
          soldOut: Boolean(data.soldOut),
        };
      });
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped as Error);
      }
    }
  );
}

export function subscribeTables(
  onData: (tables: TableItem[]) => void,
  onError: (err: Error) => void
): Unsubscribe {
  const path = 'tables';
  const q = query(collection(db, path), orderBy('number', 'asc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: TableItem[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          number: Number(data.number) || 1,
          seats: Number(data.seats) || 2,
          status: data.status === 'occupied' ? 'occupied' : 'free',
        };
      });
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped as Error);
      }
    }
  );
}

export function subscribeComments(
  onData: (comments: TasteComment[]) => void,
  onError: (err: Error) => void
): Unsubscribe {
  const path = 'comments';
  const q = query(collection(db, path), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: TasteComment[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          dishId: String(data.dishId || ''),
          author: String(data.author || ''),
          text: String(data.text || ''),
          createdAt: toMillis(data.createdAt),
        };
      });
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped as Error);
      }
    }
  );
}

export function subscribeAdminOrders(
  onData: (orders: Order[], hasNewOrder: boolean) => void,
  onError: (err: Error) => void
): Unsubscribe {
  const path = 'orders';
  const q = query(collection(db, path), orderBy('createdAt', 'desc'));
  let initialResolved = false;

  return onSnapshot(
    q,
    (snapshot) => {
      const hasNewOrder =
        initialResolved &&
        snapshot
          .docChanges()
          .some((change) => change.type === 'added' && change.doc.data().status === 'new');
      initialResolved = true;

      const items: Order[] = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          dishId: String(data.dishId || ''),
          dishName: data.dishName as LocalizedText,
          quantity: Number(data.quantity) || 1,
          unitPrice: Number(data.unitPrice) || 0,
          addOns: Array.isArray(data.addOns) ? (data.addOns as QuickAddOn[]) : [],
          totalPrice: Number(data.totalPrice) || 0,
          tasteTags: Array.isArray(data.tasteTags) ? (data.tasteTags as TasteTagId[]) : [],
          tasteNote: String(data.tasteNote || ''),
          orderType: data.orderType === 'takeaway' ? 'takeaway' : 'table',
          tableId: typeof data.tableId === 'string' ? data.tableId : undefined,
          tableNumber: typeof data.tableNumber === 'number' ? data.tableNumber : undefined,
          tableSeats: typeof data.tableSeats === 'number' ? data.tableSeats : undefined,
          customerName: typeof data.customerName === 'string' ? data.customerName : undefined,
          customerPhone: typeof data.customerPhone === 'string' ? data.customerPhone : undefined,
          pickupNote: typeof data.pickupNote === 'string' ? data.pickupNote : undefined,
          status: (data.status as OrderStatus) || 'new',
          createdAt: toMillis(data.createdAt),
        };
      });

      onData(items, hasNewOrder);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped as Error);
      }
    }
  );
}

export function subscribeSingleOrderStatus(
  orderId: string,
  onUpdate: (orderId: string, order: Order | null) => void,
  onError: (err: Error) => void
): Unsubscribe {
  const path = `order_statuses/${orderId}`;
  return onSnapshot(
    doc(db, 'order_statuses', orderId),
    (snapshot) => {
      if (!snapshot.exists()) {
        onUpdate(orderId, null);
        return;
      }
      const data = snapshot.data();
      const order: Order = {
        id: snapshot.id,
        dishId: String(data.dishId || ''),
        dishName: data.dishName as LocalizedText,
        quantity: Number(data.quantity) || 1,
        unitPrice: Number(data.unitPrice) || 0,
        addOns: Array.isArray(data.addOns) ? (data.addOns as QuickAddOn[]) : [],
        totalPrice: Number(data.totalPrice) || 0,
        tasteTags: Array.isArray(data.tasteTags) ? (data.tasteTags as TasteTagId[]) : [],
        tasteNote: String(data.tasteNote || ''),
        orderType: data.orderType === 'takeaway' ? 'takeaway' : 'table',
        tableId: typeof data.tableId === 'string' ? data.tableId : undefined,
        tableNumber: typeof data.tableNumber === 'number' ? data.tableNumber : undefined,
        tableSeats: typeof data.tableSeats === 'number' ? data.tableSeats : undefined,
        status: (data.status as OrderStatus) || 'new',
        createdAt: toMillis(data.createdAt),
      };
      onUpdate(orderId, order);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, path);
      } catch (wrapped) {
        onError(wrapped as Error);
      }
    }
  );
}

// --- Seed Initial Starter Data (Admin-only, idempotent) ---

export async function seedInitialCatalogIfEmpty(
  existingDishCount: number,
  existingTableCount: number,
  existingCommentCount: number
): Promise<boolean> {
  if (existingDishCount > 0 && existingTableCount > 0) {
    return false;
  }

  try {
    const catalogBatch = writeBatch(db);
    let hasCatalogWrites = false;

    if (existingDishCount === 0) {
      for (const dish of INITIAL_DISHES) {
        const docData: Record<string, unknown> = {
          id: dish.id,
          category: dish.category,
          name: sanitizeLocalizedName(dish.name),
          description: sanitizeLocalizedDesc(dish.description),
          price: dish.price,
          image: clampText(dish.image, 1000),
          soldOut: Boolean(dish.soldOut),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (dish.badge) {
          docData.badge = dish.badge;
        }
        catalogBatch.set(doc(db, 'dishes', dish.id), docData);
        hasCatalogWrites = true;
      }
    }

    if (existingTableCount === 0) {
      for (const tbl of INITIAL_TABLES) {
        catalogBatch.set(doc(db, 'tables', tbl.id), {
          id: tbl.id,
          number: tbl.number,
          seats: tbl.seats,
          status: tbl.status,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        hasCatalogWrites = true;
      }
    }

    if (hasCatalogWrites) {
      await catalogBatch.commit();
    }

    if (existingCommentCount === 0 && existingDishCount === 0) {
      const commentsBatch = writeBatch(db);
      for (const cmt of INITIAL_COMMENTS) {
        commentsBatch.set(doc(db, 'comments', cmt.id), {
          id: cmt.id,
          dishId: cmt.dishId,
          author: clampText(cmt.author, 60),
          text: clampText(cmt.text, 400),
          createdAt: serverTimestamp(),
        });
      }
      await commentsBatch.commit();
    }

    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'dishes/tables/comments');
  }
}

// --- Customer & Admin Mutations ---

export async function placeOrderInFirestore(payload: {
  dish: Dish;
  quantity: number;
  addOns: QuickAddOn[];
  tasteTags: TasteTagId[];
  tasteNote: string;
  orderType: OrderType;
  table?: TableItem;
  customerName?: string;
  customerPhone?: string;
  pickupNote?: string;
    lang?: Language;
  fcmToken?: string;
    }): Promise<string> {
  const orderId = generateUnguessableOrderId();
  const safeQty = Math.min(50, Math.max(1, Math.round(payload.quantity)));
  const safeAddOns = payload.addOns.slice(0, 10).map((a) => ({
    id: sanitizeId(a.id, 'addon'),
    name: sanitizeLocalizedName(a.name),
    price: Math.max(0, Number(a.price) || 0),
  }));
  const addOnsTotal = safeAddOns.reduce((sum, item) => sum + item.price, 0);
  const unitPrice = Math.max(1, Number(payload.dish.price) || 1);
  const totalPrice = unitPrice * safeQty + addOnsTotal;
  const safeTags = payload.tasteTags.slice(0, 5);
  const safeTasteNote = clampText(payload.tasteNote || '', 300);

  const baseStatusDoc: Record<string, unknown> = {
    id: orderId,
    dishId: sanitizeId(payload.dish.id, 'dish'),
    dishName: sanitizeLocalizedName(payload.dish.name),
    quantity: safeQty,
    unitPrice,
    addOns: safeAddOns,
    totalPrice,
    tasteTags: safeTags,
    tasteNote: safeTasteNote,
    orderType: payload.orderType,
    status: 'new',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (payload.orderType === 'table' && payload.table) {
    baseStatusDoc.tableId = sanitizeId(payload.table.id, 'tbl');
    baseStatusDoc.tableNumber = Math.max(1, Math.round(payload.table.number));
    baseStatusDoc.tableSeats = Math.max(1, Math.round(payload.table.seats));
  }

  const fullOrderDoc: Record<string, unknown> = { ...baseStatusDoc };
  if (payload.orderType === 'takeaway') {
    fullOrderDoc.customerName = clampText(payload.customerName || 'Guest', 100) || 'Guest';
    fullOrderDoc.customerPhone = clampText(payload.customerPhone || '000', 30) || '000';
    const cleanNote = clampText(payload.pickupNote || '', 200);
    if (cleanNote) {
      fullOrderDoc.pickupNote = cleanNote;
    }
  }
const safeLang = payload.lang && ['en', 'ta', 'si'].includes(payload.lang) ? payload.lang : 'en';
fullOrderDoc.lang = safeLang;
if (payload.fcmToken) {
  fullOrderDoc.fcmToken = clampText(payload.fcmToken, 500);
}
  
  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'orders', orderId), fullOrderDoc);
    batch.set(doc(db, 'order_statuses', orderId), baseStatusDoc);

    if (payload.orderType === 'table' && payload.table) {
      batch.update(doc(db, 'tables', payload.table.id), {
        status: 'occupied',
        updatedAt: serverTimestamp(),
      });
    }

    await batch.commit();
    return orderId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `orders/${orderId}`);
  }
}

export async function updateOrderStatusInFirestore(
  orderId: string,
  nextStatus: OrderStatus
): Promise<void> {
  try {
    const batch = writeBatch(db);
    batch.update(doc(db, 'orders', orderId), {
      status: nextStatus,
      updatedAt: serverTimestamp(),
    });
    batch.update(doc(db, 'order_statuses', orderId), {
      status: nextStatus,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `orders/${orderId}`);
  }
}

export async function resetDayOrdersInFirestore(orderIds: string[]): Promise<void> {
  if (orderIds.length === 0) return;
  try {
    // Firestore batch limit is 500 ops; each order deletes 2 docs (orders + order_statuses)
    const chunkSize = 200;
    for (let i = 0; i < orderIds.length; i += chunkSize) {
      const chunk = orderIds.slice(i, i + chunkSize);
      const batch = writeBatch(db);
      for (const id of chunk) {
        batch.delete(doc(db, 'orders', id));
        batch.delete(doc(db, 'order_statuses', id));
      }
      await batch.commit();
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, 'orders');
  }
}

export async function saveDishInFirestore(data: {
  id?: string;
  category: DishCategory;
  badge?: DishBadge;
  nameEn: string;
  nameTa: string;
  nameSi: string;
  descEn: string;
  descTa: string;
  descSi: string;
  price: number;
  image: string;
}): Promise<void> {
  const dishId = data.id
    ? sanitizeId(data.id, 'dish')
    : `${data.category === 'snacks' ? 'snack' : 'dish'}-${Date.now().toString(36)}-${Math.random()
        .toString(36)
        .slice(2, 6)}`;

  const payload: Record<string, unknown> = {
    id: dishId,
    category: data.category,
    name: sanitizeLocalizedName({
      en: data.nameEn,
      ta: data.nameTa,
      si: data.nameSi,
    }),
    description: sanitizeLocalizedDesc({
      en: data.descEn,
      ta: data.descTa,
      si: data.descSi,
    }),
    price: Math.min(1000000, Math.max(1, Number(data.price) || 1)),
    image: clampText(data.image || '', 950_000),
    
    updatedAt: serverTimestamp(),
  };

  if (data.badge === 'chefs_pick' || data.badge === 'popular') {
    payload.badge = data.badge;
  }

  try {
    if (data.id) {
      const existingSnap = await getDoc(doc(db, 'dishes', dishId));
      const existingData = existingSnap.data();
      await setDoc(doc(db, 'dishes', dishId), {
        ...payload,
        soldOut: Boolean(existingData?.soldOut ?? false),
        createdAt: existingData?.createdAt ?? serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'dishes', dishId), {
        ...payload,
        soldOut: false,
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `dishes/${dishId}`);
  }
}

export async function toggleDishSoldOutInFirestore(
  dishId: string,
  nextSoldOut: boolean
): Promise<void> {
  try {
    await updateDoc(doc(db, 'dishes', dishId), {
      soldOut: nextSoldOut,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `dishes/${dishId}`);
  }
}

export async function deleteDishInFirestore(dishId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'dishes', dishId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `dishes/${dishId}`);
  }
}

export async function saveTableInFirestore(data: {
  id?: string;
  number: number;
  seats: number;
}): Promise<void> {
  const tableId = data.id
    ? sanitizeId(data.id, 'tbl')
    : `tbl-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

  try {
    if (data.id) {
      await updateDoc(doc(db, 'tables', tableId), {
        number: Math.min(999, Math.max(1, Math.round(data.number))),
        seats: Math.min(50, Math.max(1, Math.round(data.seats))),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'tables', tableId), {
        id: tableId,
        number: Math.min(999, Math.max(1, Math.round(data.number))),
        seats: Math.min(50, Math.max(1, Math.round(data.seats))),
        status: 'free',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `tables/${tableId}`);
  }
}

export async function updateTableStatusInFirestore(
  tableId: string,
  status: 'free' | 'occupied'
): Promise<void> {
  try {
    await updateDoc(doc(db, 'tables', tableId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `tables/${tableId}`);
  }
}

export async function addCommentInFirestore(
  dishId: string,
  author: string,
  text: string
): Promise<void> {
  const commentId = `cmt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  try {
    await setDoc(doc(db, 'comments', commentId), {
      id: commentId,
      dishId: sanitizeId(dishId, 'dish'),
      author: clampText(author, 60),
      text: clampText(text, 400),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `comments/${commentId}`);
  }
} 
export async function deleteCommentInFirestore(commentId: string): Promise<void> {
  if (!commentId) return;
  await deleteDoc(doc(db, 'comments', commentId));
}

