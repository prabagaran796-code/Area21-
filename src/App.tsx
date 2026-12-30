import { useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { CheckCircle2, Cloud, LogOut, ShieldCheck, Trash2 } from 'lucide-react';
import {
  Dish,
  DishBadge,
  DishCategory,
  Language,
  Order,
  OrderStatus,
  OrderType,
  QuickAddOn,
  TabId,
  TableItem,
  TasteComment,
  TasteTagId,
} from '../types';
import { TRANSLATIONS } from '../i18n';
import { INITIAL_COMMENTS, INITIAL_DISHES, INITIAL_TABLES } from '../initialData';
import { playLuxuryChime } from '../sound';
import { auth, googleProvider } from '../firebase';
import {
  addCommentInFirestore,
  deleteCommentInFirestore,
  deleteDishInFirestore,
  placeOrderInFirestore,
  resetDayOrdersInFirestore,
  saveDishInFirestore,
  saveTableInFirestore,
  seedInitialCatalogIfEmpty,
  subscribeAdminOrders,
  subscribeComments,
  subscribeDishes,
  subscribeSingleOrderStatus,
  subscribeTables,
  toggleDishSoldOutInFirestore,
  updateOrderStatusInFirestore,
  updateTableStatusInFirestore,
  verifyAdminPermission,
} from '../firestoreService';
import { Header } from '../Header';
import { BottomNav } from '../BottomNav';
import { HomeTab } from '../HomeTab';
import { MenuTab } from '../MenuTab';
import { OrderModal } from '../OrderModal';
import { OrdersTab } from '../OrdersTab';
import { CommentsTab } from '../CommentsTab';
import { TablesTab } from '../TablesTab';
import { DishModal, PinModal, TableModal } from '../AdminModals';
import { HomePage } from '../HomePage';

const STORAGE_KEYS = {
  lang: 'area21_lang_v1',
  myOrderIds: 'area21_my_order_ids_v1',
  myOrderMeta: 'area21_my_order_meta_v1',
  sound: 'area21_sound_v1',
};

const ADMIN_PIN = '1234';

interface LocalOrderMeta {
  customerName?: string;
  customerPhone?: string;
  pickupNote?: string;
}

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(fallback) && !Array.isArray(parsed)) return fallback;
    return parsed as T;
  } catch {
    return fallback;
  }
}

function loadStringArray(key: string): string[] {
  const value = loadFromStorage<unknown>(key, []);
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string')
    : [];
}

function loadOrderMetaMap(key: string): Record<string, LocalOrderMeta> {
  const value = loadFromStorage<unknown>(key, {});
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return {};
  }
  return value as Record<string, LocalOrderMeta>;
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result);
      else reject(new Error('Failed to read image'));
    };
    reader.onerror = () => reject(reader.error || new Error('File read error'));
    reader.readAsDataURL(file);
  });
}

export default function App() {
  const [lang, setLang] = useState<Language>(() =>
    loadFromStorage<Language>(STORAGE_KEYS.lang, 'en')
  );
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [firestoreDishes, setFirestoreDishes] = useState<Dish[]>([]);
  const [dishesLoaded, setDishesLoaded] = useState(false);
  const [firestoreTables, setFirestoreTables] = useState<TableItem[]>([]);
  const [tablesLoaded, setTablesLoaded] = useState(false);
  const [firestoreComments, setFirestoreComments] = useState<TasteComment[]>([]);
  const [commentsLoaded, setCommentsLoaded] = useState(false);
  const [adminOrders, setAdminOrders] = useState<Order[]>([]);
  const [myOrdersMap, setMyOrdersMap] = useState<Record<string, Order>>({});
  const [myOrderIds, setMyOrderIds] = useState<string[]>(() =>
    loadStringArray(STORAGE_KEYS.myOrderIds)
  );
  const [myOrderMeta, setMyOrderMeta] = useState<Record<string, LocalOrderMeta>>(() =>
    loadOrderMetaMap(STORAGE_KEYS.myOrderMeta)
  );
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() =>
    loadFromStorage<boolean>(STORAGE_KEYS.sound, true)
  );
  const [isAdmin, setIsAdmin] = useState(false);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isFirebaseAdmin, setIsFirebaseAdmin] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [seedingBusy, setSeedingBusy] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);
  const [orderingDish, setOrderingDish] = useState<Dish | null>(null);
  const [editingDish, setEditingDish] = useState<Dish | null>(null);
  const [addDishCategory, setAddDishCategory] = useState<DishCategory | null>(null);
  const [deletingDishId, setDeletingDishId] = useState<string | null>(null);
  const [deletingCommentId, setDeletingCommentId] = useState<string | null>(null);
  const [editingTable, setEditingTable] = useState<TableItem | null>(null);
  const [showAddTable, setShowAddTable] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [fatalError, setFatalError] = useState<Error | null>(null);
  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;
  const seededAttemptedRef = useRef(false);
  const prevCustomerReadyIdsRef = useRef<Set<string>>(new Set());
  const t = TRANSLATIONS[lang];

  if (fatalError) throw fatalError;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
    } catch {
      // Ignore storage quota errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.myOrderIds, JSON.stringify(myOrderIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [myOrderIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.myOrderMeta, JSON.stringify(myOrderMeta));
    } catch {
      // Ignore storage quota errors
    }
  }, [myOrderMeta]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.sound, JSON.stringify(soundEnabled));
    } catch {
      // Ignore storage quota errors
    }
  }, [soundEnabled]);

  useEffect(() => {
    const previousOnError = window.onerror;
    const onError: OnErrorEventHandler = (message, source, lineno, colno, error) => {
      const stack = error instanceof Error ? error.stack : undefined;
      console.error(
        'Temporary window.onerror stack:',
        stack ?? `${message} (${source}:${lineno}:${colno})`
      );
      return previousOnError?.call(window, message, source, lineno, colno, error) ?? false;
    };
    window.onerror = onError;
    return () => {
      if (window.onerror === onError) window.onerror = previousOnError;
    };
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setAuthUser(user);
      setAuthError(null);
      if (!user) {
        setIsFirebaseAdmin(false);
        setAuthReady(true);
        return;
      }
      const allowed = await verifyAdminPermission(user.uid, user.email, user.emailVerified);
      setIsFirebaseAdmin(allowed);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    const unsubDishes = subscribeDishes(
      (items) => {
        setFirestoreDishes(Array.isArray(items) ? items : []);
        setDishesLoaded(true);
      },
      (err) => {
        console.error('Dishes subscription notice:', err);
      }
    );
    const unsubTables = subscribeTables(
      (items) => {
        setFirestoreTables(Array.isArray(items) ? items : []);
        setTablesLoaded(true);
      },
      (err) => {
        console.error('Tables subscription notice:', err);
      }
    );
    const unsubComments = subscribeComments(
      (items) => {
        setFirestoreComments(Array.isArray(items) ? items : []);
        setCommentsLoaded(true);
      },
      (err) => {
        console.error('Comments subscription notice:', err);
      }
    );
    return () => {
      unsubDishes();
      unsubTables();
      unsubComments();
    };
  }, []);

  useEffect(() => {
    if (!authReady || !isAdmin || !isFirebaseAdmin || !dishesLoaded || !tablesLoaded || !commentsLoaded) return;
    if (firestoreDishes.length > 0 && firestoreTables.length > 0) return;
    if (seededAttemptedRef.current) return;
    seededAttemptedRef.current = true;
    setSeedingBusy(true);
    seedInitialCatalogIfEmpty(firestoreDishes.length, firestoreTables.length, firestoreComments.length)
      .catch((err) => {
        seededAttemptedRef.current = false;
        setFatalError(err as Error);
      })
      .finally(() => setSeedingBusy(false));
  }, [
    authReady,
    isAdmin,
    isFirebaseAdmin,
    dishesLoaded,
    tablesLoaded,
    commentsLoaded,
    firestoreDishes.length,
    firestoreTables.length,
    firestoreComments.length,
  ]);

  useEffect(() => {
    if (!authReady || !isAdmin || !isFirebaseAdmin) {
      setAdminOrders([]);
      return;
    }
    const unsub = subscribeAdminOrders(
      (items, hasNewOrder) => {
        setAdminOrders(Array.isArray(items) ? items : []);
        if (hasNewOrder && soundEnabledRef.current) playLuxuryChime();
      },
      (err) => {
        console.error('Admin orders subscription notice:', err);
      }
    );
    return () => unsub();
  }, [authReady, isAdmin, isFirebaseAdmin]);

  useEffect(() => {
    const safeOrderIds = Array.isArray(myOrderIds) ? myOrderIds : [];
    if (safeOrderIds.length === 0) {
      setMyOrdersMap({});
      return;
    }
    const validIds = safeOrderIds.filter(
      (id): id is string => typeof id === 'string' && id.length >= 16
    );
    const unsubs = validIds.map((orderId) =>
      subscribeSingleOrderStatus(
        orderId,
        (id, order) => {
          setMyOrdersMap((prev) => {
            const next = { ...prev };
            if (!order) delete next[id];
            else next[id] = order;
            return next;
          });
          if (order && order.status === 'ready' && !prevCustomerReadyIdsRef.current.has(order.id)) {
            prevCustomerReadyIdsRef.current.add(order.id);
            if (soundEnabledRef.current) playLuxuryChime();
          }
        },
        (err) => {
          console.error('Order status subscription notice:', err);
        }
      )
    );
    return () =>
      unsubs.forEach((unsubscribe) => {
        if (typeof unsubscribe === 'function') unsubscribe();
      });
  }, [myOrderIds]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage((prev) => (prev === msg ? null : prev)), 2800);
  };

  const isCloudCatalogReady = firestoreDishes.length > 0 && firestoreTables.length > 0;
  const catalogPending = dishesLoaded && tablesLoaded && !isCloudCatalogReady;
  const dishes = useMemo(
    () => (firestoreDishes.length > 0 ? firestoreDishes : INITIAL_DISHES),
    [firestoreDishes]
  );
  const tables = useMemo(
    () => (firestoreTables.length > 0 ? firestoreTables : INITIAL_TABLES),
    [firestoreTables]
  );
  const comments = useMemo(
    () => (firestoreComments.length > 0 ? firestoreComments : INITIAL_COMMENTS),
    [firestoreComments]
  );
  const myOrders = useMemo(() => {
    const safeOrderIds = Array.isArray(myOrderIds) ? myOrderIds : [];
    const safeAdminOrders = Array.isArray(adminOrders) ? adminOrders : [];
    const safeMeta =
      myOrderMeta && typeof myOrderMeta === 'object' && !Array.isArray(myOrderMeta)
        ? myOrderMeta
        : {};

    if (isAdmin && isFirebaseAdmin) {
      return safeAdminOrders.filter((order) => safeOrderIds.includes(order.id));
    }
    return safeOrderIds
      .map((id) => {
        const order = myOrdersMap[id];
        if (!order) return null;
        const localMeta = safeMeta[id];
        if (!localMeta) return order;
        return {
          ...order,
          customerName: order.customerName || localMeta.customerName,
          customerPhone: order.customerPhone || localMeta.customerPhone,
          pickupNote: order.pickupNote || localMeta.pickupNote,
        };
      })
      .filter((item): item is Order => item !== null);
  }, [isAdmin, isFirebaseAdmin, adminOrders, myOrderIds, myOrdersMap, myOrderMeta]);

  const requireAdmin = (action?: () => void) => {
    if (isAdmin) {
      action?.();
      return;
    }
    setPendingAction(() => action || null);
    setShowPinModal(true);
  };

  const requireCloudAdmin = (action: () => void) =>
    requireAdmin(() => {
      if (!isFirebaseAdmin) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        showToast(t.admin.cloudRequiredTitle);
        return;
      }
      action();
    });

  const handleAdminToggle = () => {
    if (isAdmin) {
      setIsAdmin(false);
      if (activeTab === 'tables') setActiveTab('home');
      showToast(t.admin.locked);
    } else {
      setPendingAction(null);
      setShowPinModal(true);
    }
  };

  const handleUnlockPin = (pin: string): boolean => {
    if (pin !== ADMIN_PIN) return false;
    setIsAdmin(true);
    setShowPinModal(false);
    showToast(t.admin.unlocked);
    if (pendingAction) {
      const action = pendingAction;
      setPendingAction(null);
      action();
    }
    return true;
  };

  const handleOwnerGoogleSignIn = async () => {
    if (authBusy) return;
    setAuthBusy(true);
    setAuthError(null);
    try {
      const credential = await signInWithPopup(auth, googleProvider);
      const allowed = await verifyAdminPermission(
        credential.user.uid,
        credential.user.email,
        credential.user.emailVerified
      );
      setIsFirebaseAdmin(allowed);
      if (!allowed) setAuthError(t.admin.notOwnerAccount);
      else showToast(t.admin.cloudConnectedLabel);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (!msg.includes('popup-closed-by-user')) setAuthError(msg);
    } finally {
      setAuthBusy(false);
    }
  };

  const handleOwnerSignOut = async () => {
    await signOut(auth);
    setIsFirebaseAdmin(false);
    setAuthError(null);
  };

  const handleManualSeed = async () => {
    if (!isFirebaseAdmin || seedingBusy) return;
    setSeedingBusy(true);
    try {
      await seedInitialCatalogIfEmpty(
        firestoreDishes.length,
        firestoreTables.length,
        firestoreComments.length
      );
      showToast(t.admin.cloudConnectedLabel);
    } catch (err) {
      setFatalError(err as Error);
    } finally {
      setSeedingBusy(false);
    }
  };

  const handleConfirmOrder = async (payload: {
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
  }) => {
    const newOrderId = await placeOrderInFirestore(payload);
    setMyOrderIds((prev) => [newOrderId, ...(Array.isArray(prev) ? prev : [])]);
    if (payload.orderType === 'takeaway') {
      setMyOrderMeta((prev) => ({
        ...(prev && typeof prev === 'object' && !Array.isArray(prev) ? prev : {}),
        [newOrderId]: {
          customerName: payload.customerName,
          customerPhone: payload.customerPhone,
          pickupNote: payload.pickupNote,
        },
      }));
    }
    if (soundEnabled) playLuxuryChime();
    setOrderingDish(null);
    showToast(t.orderModal.orderPlacedSuccess);
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) playLuxuryChime();
  };

  const handleUpdateOrderStatus = async (orderId: string, nextStatus: OrderStatus) => {
    if (!isFirebaseAdmin) {
      showToast(t.admin.cloudRequiredTitle);
      return;
    }
    try {
      await updateOrderStatusInFirestore(orderId, nextStatus);
    } catch (err) {
      setFatalError(err as Error);
    }
  };

  const handleFreeTable = async (tableId: string) => {
    if (!isFirebaseAdmin) {
      showToast(t.admin.cloudRequiredTitle);
      return;
    }
    try {
      await updateTableStatusInFirestore(tableId, 'free');
      showToast(t.orders.tableFreed);
    } catch (err) {
      setFatalError(err as Error);
    }
  };

  const handleToggleSoldOut = async (dishId: string) => {
    if (!isFirebaseAdmin) {
      showToast(t.admin.cloudRequiredTitle);
      return;
    }
    const target = dishes.find((dish) => dish.id === dishId);
    if (!target) return;
    try {
      await toggleDishSoldOutInFirestore(dishId, !target.soldOut);
    } catch (err) {
      setFatalError(err as Error);
    }
  };

  const handleUploadDishImage = async (file: File): Promise<string> => {
    if (!isFirebaseAdmin) {
      throw new Error(t.admin.cloudRequiredTitle);
    }
    const dataUrl = await fileToDataUrl(file);
    if (dataUrl.length > 900_000) {
      throw new Error('Image too large after compression');
    }
    return dataUrl;
  };
    const handleSaveDish = async (data: {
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
  }) => {
    if (!isFirebaseAdmin) {
      showToast(t.admin.cloudRequiredTitle);
      return;
    }
    try {
      await saveDishInFirestore(data);
      setEditingDish(null);
      setAddDishCategory(null);
      showToast(t.menu.saveDish);
    } catch (err) {
      setFatalError(err as Error);
    }
  };

  const handleDeleteDishConfirmed = async () => {
    if (!deletingDishId || !isFirebaseAdmin) return;
    try {
      await deleteDishInFirestore(deletingDishId);
      setDeletingDishId(null);
      showToast('Item deleted');
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      showToast(msg || 'Delete failed');
    }
  };

  const handleDeleteCommentConfirmed = async () => {
    if (!deletingCommentId) return;
    if (!isAdmin || !isFirebaseAdmin || !authUser) {
      showToast(t.admin.cloudRequiredTitle);
      return;
    }
    try {
      await deleteCommentInFirestore(deletingCommentId);
      setDeletingCommentId(null);
      showToast('Comment deleted');
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      showToast(msg || 'Delete failed');
    }
  };

  const handleAddComment = async (dishId: string, author: string, text: string) => {
    if (!isCloudCatalogReady) {
      showToast(t.admin.catalogPendingSub);
      return;
    }
    try {
      await addCommentInFirestore(dishId, author, text);
      showToast(t.comments.commentPosted);
    } catch (err) {
      setFatalError(err as Error);
    }
  };

  const handleToggleTableStatus = (tableId: string) =>
    requireCloudAdmin(async () => {
      const target = tables.find((table) => table.id === tableId);
      if (!target) return;
      try {
        await updateTableStatusInFirestore(tableId, target.status === 'free' ? 'occupied' : 'free');
      } catch (err) {
        setFatalError(err as Error);
      }
    });

  const handleSaveTable = async (data: { id?: string; number: number; seats: number }) => {
    if (!isFirebaseAdmin) {
      showToast(t.admin.cloudRequiredTitle);
      return;
    }
    try {
      await saveTableInFirestore(data);
      setEditingTable(null);
      setShowAddTable(false);
    } catch (err) {
      setFatalError(err as Error);
    }
  };

  const handleResetSummary = async () => {
    if (!isFirebaseAdmin) {
      showToast(t.admin.cloudRequiredTitle);
      return;
    }
    try {
      const safeAdminOrders = Array.isArray(adminOrders) ? adminOrders : [];
      await resetDayOrdersInFirestore(safeAdminOrders.map((order) => order.id));
      setMyOrderIds([]);
      setMyOrderMeta({});
    } catch (err) {
      setFatalError(err as Error);
    }
  };

  const handleSelectTab = (tab: TabId) => {
    if (tab === 'tables' && !isAdmin) {
      requireAdmin(() => setActiveTab('tables'));
      return;
    }
    setActiveTab(tab);
  };

  const safeTables = Array.isArray(tables) ? tables : [];
  const safeAdminOrders = Array.isArray(adminOrders) ? adminOrders : [];
  const safeMyOrders = Array.isArray(myOrders) ? myOrders : [];

  const freeTables = safeTables
    .filter((table) => table.status === 'free')
    .sort((a, b) => a.number - b.number);
  const openOrdersCount =
    isAdmin && isFirebaseAdmin
      ? safeAdminOrders.filter((order) => order.status !== 'completed').length
      : 0;
  const hasReadyCustomerOrder = safeMyOrders.some((order) => order.status === 'ready');

  return (
    <>
      <div className="min-h-[100dvh] w-full bg-black text-neutral-100 flex flex-col">
        <Header
          lang={lang}
          onChangeLang={setLang}
          isAdmin={isAdmin}
          onAdminToggle={handleAdminToggle}
          t={t}
        />
        {toastMessage && (
          <div
            role="status"
            className="fixed top-[62px] left-1/2 -translate-x-1/2 z-50 w-[calc(100%-24px)] max-w-md bg-[#111114] border border-[#FFEA00] rounded-xl px-3.5 py-2.5 shadow-xl flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#FFEA00]"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0 text-[#FFEA00]" />
            <span className="truncate">{toastMessage}</span>
          </div>
        )}
        <main className="flex-1 w-full max-w-5xl mx-auto px-3 sm:px-5 pt-3 pb-[74px] space-y-3">
          {isAdmin && isFirebaseAdmin && authUser && (
            <section className="bg-[#0D0B04] border border-[#FFD700]/45 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
              <div className="flex items-center gap-2 min-w-0">
                <ShieldCheck className="w-4 h-4 text-[#FFEA00] shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#FFEA00] truncate">
                    {t.admin.cloudConnectedLabel}
                  </p>
                  <p className="text-[11px] text-neutral-400 truncate">{authUser.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {catalogPending && (
                  <button
                    type="button"
                    disabled={seedingBusy}
                    onClick={handleManualSeed}
                    className="px-2.5 py-1.5 rounded-lg gold-gradient-bg text-black text-xs font-bold whitespace-nowrap disabled:opacity-60"
                  >
                    {seedingBusy ? '...' : t.admin.seedCatalog}
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleOwnerSignOut}
                  className="px-2.5 py-1.5 rounded-lg border border-neutral-700 text-neutral-200 hover:border-neutral-500 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{t.admin.signOut}</span>
                </button>
              </div>
            </section>
          )}
          {isAdmin && !(isFirebaseAdmin && authUser) && (
            <section className="bg-[#0D0B04] border border-[#FFD700]/45 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
              <div className="flex items-center gap-2 min-w-0">
                <Cloud className="w-4 h-4 text-[#FFEA00] shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#FFEA00] truncate">
                    {t.admin.cloudRequiredTitle}
                  </p>
                  {authError && <p className="text-[11px] text-red-400 truncate">{authError}</p>}
                </div>
              </div>
              <button
                type="button"
                disabled={authBusy}
                onClick={handleOwnerGoogleSignIn}
                className="px-3 py-1.5 rounded-lg gold-gradient-bg text-black text-xs font-bold whitespace-nowrap disabled:opacity-60 shrink-0"
              >
                {authBusy ? '...' : 'Connect Owner Google Account'}
              </button>
            </section>
          )}
          {activeTab === 'home' && (
            <HomePage
              lang={lang}
              userName={authUser?.displayName}
              dishes={Array.isArray(dishes) ? dishes : []}
              onChangeLang={(nextLang) => setLang(nextLang as Language)}
              onViewMenu={() => setActiveTab('menu')}
              onOrderFood={() => setActiveTab('menu')}
              onMyOrders={() => setActiveTab('orders')}
              onFavorites={() => setActiveTab('menu')}
              onContact={() => setActiveTab('comments')}
            />
          )}

          {(activeTab === 'menu' || activeTab === 'snacks') && (
            <MenuTab
              category={activeTab === 'snacks' ? 'snacks' : 'main'}
              lang={lang}
              dishes={Array.isArray(dishes) ? dishes : []}
              isAdmin={isAdmin}
              onOrderDish={setOrderingDish}
              onToggleSoldOut={(dishId) => requireCloudAdmin(() => handleToggleSoldOut(dishId))}
              onEditDish={(dish) => requireCloudAdmin(() => setEditingDish(dish))}
              onDeleteDish={(dishId) => requireCloudAdmin(() => setDeletingDishId(dishId))}
              onAddDish={() =>
                requireCloudAdmin(() =>
                  setAddDishCategory(activeTab === 'snacks' ? 'snacks' : 'main')
                )
              }
              t={t}
            />
          )}
          {activeTab === 'orders' && (
            <OrdersTab
              lang={lang}
              t={t}
              orders={
                isAdmin
                  ? Array.isArray(adminOrders)
                    ? adminOrders
                    : []
                  : Array.isArray(myOrders)
                    ? myOrders
                    : []
              }
              myOrderIds={Array.isArray(myOrders) ? myOrders.map((o) => o.id) : []}
              tables={Array.isArray(tables) ? tables : []}
              soundEnabled={soundEnabled}
              isAdmin={isAdmin && isFirebaseAdmin}
              onToggleSound={handleToggleSound}
              onUpdateStatus={handleUpdateOrderStatus}
              onFreeTable={handleFreeTable}
            />
          )}
          {activeTab === 'comments' && (
            <CommentsTab
              lang={lang}
              dishes={Array.isArray(dishes) ? dishes : []}
              comments={Array.isArray(comments) ? comments : []}
              onAddComment={handleAddComment}
              canDeleteComment={Boolean(isAdmin && isFirebaseAdmin && authUser)}
              onRequestDeleteComment={(commentId) =>
                requireCloudAdmin(() => setDeletingCommentId(commentId))
              }
              t={t}
            />
          )}
          {activeTab === 'tables' && isAdmin && (
            <TablesTab
              lang={lang}
              tables={Array.isArray(tables) ? tables : []}
              isAdmin={isAdmin}
              onToggleTableStatus={handleToggleTableStatus}
              onEditTable={(table) => requireCloudAdmin(() => setEditingTable(table))}
              onAddTable={() => requireCloudAdmin(() => setShowAddTable(true))}
              t={t}
            />
          )}
        </main>
        <BottomNav
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          isAdmin={isAdmin}
          openOrdersCount={openOrdersCount}
          hasReadyCustomerOrder={hasReadyCustomerOrder}
          t={t}
        />
        {orderingDish && (
          <OrderModal
            lang={lang}
            dish={orderingDish}
            freeTables={freeTables}
            isCloudReady={isCloudCatalogReady}
            onClose={() => setOrderingDish(null)}
            onConfirmOrder={handleConfirmOrder}
            t={t}
          />
        )}
        {showPinModal && (
          <PinModal
            onClose={() => {
              setShowPinModal(false);
              setPendingAction(null);
            }}
            onUnlock={handleUnlockPin}
            t={t}
          />
        )}
        {(editingDish || addDishCategory) && (
          <DishModal
            dish={editingDish}
            defaultCategory={addDishCategory || 'main'}
            onClose={() => {
              setEditingDish(null);
              setAddDishCategory(null);
            }}
            onUploadImage={handleUploadDishImage}
            onSave={handleSaveDish}
            t={t}
          />
        )}
        {(editingTable || showAddTable) && (
          <TableModal
            table={editingTable}
            existingNumbers={(Array.isArray(tables) ? tables : []).map((table) => table.number)}
            onClose={() => {
              setEditingTable(null);
              setShowAddTable(false);
            }}
            onSave={handleSaveTable}
            t={t}
          />
        )}
        {deletingDishId && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="w-full max-w-sm bg-[#121216] border border-red-500/50 rounded-2xl p-4 space-y-4">
              <div className="flex items-center gap-2.5 text-red-400">
                <Trash2 className="w-5 h-5 shrink-0" />
                <h3 className="text-sm font-bold">{t.admin.deleteDishTitle}</h3>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed">{t.admin.deleteDishConfirm}</p>
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setDeletingDishId(null)}
                  className="px-3 py-1.5 rounded-lg border border-neutral-700 text-xs font-semibold text-neutral-300"
                >
                  {t.admin.cancel}
                </button>
                <button
                  type="button"
                  onClick={handleDeleteDishConfirmed}
                  className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold"
                >
                  {t.admin.delete}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      {deletingCommentId && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-[#121216] border border-red-500/50 rounded-2xl p-4 space-y-4">
            <div className="flex items-center gap-2.5 text-red-400">
              <Trash2 className="w-5 h-5 shrink-0" />
              <h3 className="text-sm font-bold">{t.admin.delete}</h3>
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Delete this taste comment permanently?
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeletingCommentId(null)}
                className="px-3 py-1.5 rounded-lg border border-neutral-700 text-xs font-semibold text-neutral-300"
              >
                {t.admin.cancel}
              </button>
              <button
                type="button"
                onClick={handleDeleteCommentConfirmed}
                className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold"
              >
                {t.admin.delete}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
