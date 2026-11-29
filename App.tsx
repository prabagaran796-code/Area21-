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
} from './types';
import { TRANSLATIONS } from './i18n';
import {
  INITIAL_COMMENTS,
  INITIAL_DISHES,
  INITIAL_TABLES,
} from './data/initialData';
import { playLuxuryChime } from './utils/sound';
import { auth, googleProvider } from './firebase';
import {
  addCommentInFirestore,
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
} from './services/firestoreService';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HomeTab } from './components/HomeTab';
import { MenuTab } from './components/MenuTab';
import { OrderModal } from './components/OrderModal';
import { OrdersTab } from './components/OrdersTab';
import { CommentsTab } from './components/CommentsTab';
import { TablesTab } from './components/TablesTab';
import { DishModal, PinModal, TableModal } from './components/AdminModals';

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
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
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
    loadFromStorage<string[]>(STORAGE_KEYS.myOrderIds, [])
  );
  const [myOrderMeta, setMyOrderMeta] = useState<Record<string, LocalOrderMeta>>(() =>
    loadFromStorage<Record<string, LocalOrderMeta>>(STORAGE_KEYS.myOrderMeta, {})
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

  const [editingTable, setEditingTable] = useState<TableItem | null>(null);
  const [showAddTable, setShowAddTable] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [fatalError, setFatalError] = useState<Error | null>(null);

  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;
  const seededAttemptedRef = useRef(false);
  const prevCustomerReadyIdsRef = useRef<Set<string>>(new Set());

  const t = TRANSLATIONS[lang];

  if (fatalError) {
    throw fatalError;
  }

  // Persist device preferences & local order IDs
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

  // Monitor Firebase Auth state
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

  // Real-time public catalog subscriptions: dishes, tables, comments
  useEffect(() => {
    const unsubDishes = subscribeDishes(
      (items) => {
        setFirestoreDishes(items);
        setDishesLoaded(true);
      },
      (err) => setFatalError(err)
    );

    const unsubTables = subscribeTables(
      (items) => {
        setFirestoreTables(items);
        setTablesLoaded(true);
      },
      (err) => setFatalError(err)
    );

    const unsubComments = subscribeComments(
      (items) => {
        setFirestoreComments(items);
        setCommentsLoaded(true);
      },
      (err) => setFatalError(err)
    );

    return () => {
      unsubDishes();
      unsubTables();
      unsubComments();
    };
  }, []);

  // Auto-seed starter catalog into Firestore when verified Owner connects and DB is empty
  useEffect(() => {
    if (!authReady || !isAdmin || !isFirebaseAdmin || !dishesLoaded || !tablesLoaded || !commentsLoaded) {
      return;
    }
    if (firestoreDishes.length > 0 && firestoreTables.length > 0) {
      return;
    }
    if (seededAttemptedRef.current) return;
    seededAttemptedRef.current = true;

    setSeedingBusy(true);
    seedInitialCatalogIfEmpty(
      firestoreDishes.length,
      firestoreTables.length,
      firestoreComments.length
    )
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

  // Admin real-time full orders subscription (ONLY when PIN 1234 unlocked & verified Firebase Admin)
  useEffect(() => {
    if (!authReady || !isAdmin || !isFirebaseAdmin) {
      setAdminOrders([]);
      return;
    }

    const unsub = subscribeAdminOrders(
      (items, hasNewOrder) => {
        setAdminOrders(items);
        if (hasNewOrder && soundEnabledRef.current) {
          playLuxuryChime();
        }
      },
      (err) => setFatalError(err)
    );

    return () => unsub();
  }, [authReady, isAdmin, isFirebaseAdmin]);

  // Customer real-time single-document listeners ONLY for their own placed order IDs
  useEffect(() => {
    if (myOrderIds.length === 0) {
      setMyOrdersMap({});
      return;
    }

    const validIds = myOrderIds.filter((id) => id.length >= 16);
    const unsubs = validIds.map((orderId) =>
      subscribeSingleOrderStatus(
        orderId,
        (id, order) => {
          setMyOrdersMap((prev) => {
            const next = { ...prev };
            if (!order) {
              delete next[id];
            } else {
              next[id] = order;
            }
            return next;
          });

          if (order && order.status === 'ready') {
            if (!prevCustomerReadyIdsRef.current.has(order.id)) {
              prevCustomerReadyIdsRef.current.add(order.id);
              if (soundEnabledRef.current) {
                playLuxuryChime();
              }
            }
          }
        },
        (err) => {
          setFatalError(err);
        }
      )
    );

    return () => {
      unsubs.forEach((u) => u());
    };
  }, [myOrderIds]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  // Display starter catalog preview until Firestore is seeded so UI is never blank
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
    if (isAdmin && isFirebaseAdmin) {
      return adminOrders.filter((o) => myOrderIds.includes(o.id));
    }
    return myOrderIds
      .map((id) => {
        const order = myOrdersMap[id];
        if (!order) return null;
        const localMeta = myOrderMeta[id];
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

  const requireCloudAdmin = (action: () => void) => {
    requireAdmin(() => {
      if (!isFirebaseAdmin) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        showToast(t.admin.cloudRequiredTitle);
        return;
      }
      action();
    });
  };

  const handleAdminToggle = () => {
    if (isAdmin) {
      setIsAdmin(false);
      if (activeTab === 'tables') {
        setActiveTab('home');
      }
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
      const fn = pendingAction;
      setPendingAction(null);
      fn();
    }
    return true;
  };

  const handleOwnerGoogleSignIn = async () => {
    if (authBusy) return;
    setAuthBusy(true);
    setAuthError(null);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      const allowed = await verifyAdminPermission(
        cred.user.uid,
        cred.user.email,
        cred.user.emailVerified
      );
      setIsFirebaseAdmin(allowed);
      if (!allowed) {
        setAuthError(t.admin.notOwnerAccount);
      } else {
        showToast(t.admin.cloudConnectedLabel);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (!msg.includes('popup-closed-by-user')) {
        setAuthError(msg);
      }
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
    setMyOrderIds((prev) => [newOrderId, ...prev]);

    if (payload.orderType === 'takeaway') {
      setMyOrderMeta((prev) => ({
        ...prev,
        [newOrderId]: {
          customerName: payload.customerName,
          customerPhone: payload.customerPhone,
          pickupNote: payload.pickupNote,
        },
      }));
    }

    if (soundEnabled) {
      playLuxuryChime();
    }

    setOrderingDish(null);
    showToast(t.orderModal.orderPlacedSuccess);
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) {
      playLuxuryChime();
    }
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
    const target = dishes.find((d) => d.id === dishId);
    if (!target) return;
    try {
      await toggleDishSoldOutInFirestore(dishId, !target.soldOut);
    } catch (err) {
      setFatalError(err as Error);
    }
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
    } catch (err) {
      setFatalError(err as Error);
    }
  };

  const handleDeleteDishConfirmed = async () => {
    if (!deletingDishId || !isFirebaseAdmin) return;
    try {
      await deleteDishInFirestore(deletingDishId);
      setDeletingDishId(null);
    } catch (err) {
      setFatalError(err as Error);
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

  const handleToggleTableStatus = (tableId: string) => {
    requireCloudAdmin(async () => {
      const target = tables.find((tbl) => tbl.id === tableId);
      if (!target) return;
      try {
        await updateTableStatusInFirestore(
          tableId,
          target.status === 'free' ? 'occupied' : 'free'
        );
      } catch (err) {
        setFatalError(err as Error);
      }
    });
  };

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
      await resetDayOrdersInFirestore(adminOrders.map((o) => o.id));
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

  const freeTables = tables
    .filter((tbl) => tbl.status === 'free')
    .sort((a, b) => a.number - b.number);
  const openOrdersCount =
    isAdmin && isFirebaseAdmin
      ? adminOrders.filter((o) => o.status !== 'completed').length
      : 0;
  const hasReadyCustomerOrder = myOrders.some((o) => o.status === 'ready');

  return (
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
        {/* Owner Cloud Authentication Bar (Admin PIN 1234 unlocked ONLY) */}
        {isAdmin && (
          <section className="bg-[#0D0B04] border border-[#FFD700]/45 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            {isFirebaseAdmin && authUser ? (
              <>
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
              </>
            ) : (
              <>
                <div className="flex items-center gap-2 min-w-0">
                  <Cloud className="w-4 h-4 text-[#FFEA00] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#FFEA00] truncate">
                      {t.admin.cloudRequiredTitle}
                    </p>
                    <p className="text-[11px] text-neutral-400 truncate">
                      {authError || t.admin.cloudRequiredSub}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={authBusy}
                  onClick={handleOwnerGoogleSignIn}
                  className="px-3 py-1.5 rounded-lg gold-gradient-bg text-black text-xs font-bold whitespace-nowrap disabled:opacity-60 self-start sm:self-auto"
                >
                  {authBusy ? '...' : t.admin.signInGoogle}
                </button>
              </>
            )}
          </section>
        )}

        {catalogPending && (
          <section className="bg-[#121006] border border-[#FFEA00]/35 rounded-xl p-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#FFEA00] truncate">
                {t.admin.catalogPendingTitle}
              </p>
              <p className="text-[11px] text-neutral-400 truncate">
                {t.admin.catalogPendingSub}
              </p>
            </div>
          </section>
        )}

        {activeTab === 'home' && (
          <HomeTab
            lang={lang}
            dishes={dishes}
            freeTablesCount={freeTables.length}
            openOrdersCount={openOrdersCount}
            isAdmin={isAdmin}
            isCloudCatalogReady={isCloudCatalogReady}
            onSelectDish={(dish) => setOrderingDish(dish)}
            onGoToMenu={() => setActiveTab('menu')}
            onGoToTables={() => handleSelectTab('tables')}
            onGoToOrders={() => setActiveTab('orders')}
            t={t}
          />
        )}

        {activeTab === 'menu' && (
          <MenuTab
            lang={lang}
            dishes={dishes}
            isAdmin={isAdmin}
            isCloudCatalogReady={isCloudCatalogReady}
            onSelectDish={(dish) => setOrderingDish(dish)}
            onToggleSoldOut={(dishId) => requireCloudAdmin(() => handleToggleSoldOut(dishId))}
            onEditDish={(dish) => requireCloudAdmin(() => setEditingDish(dish))}
            onDeleteDish={(dishId) => requireCloudAdmin(() => setDeletingDishId(dishId))}
            onAddDish={(category) => requireCloudAdmin(() => setAddDishCategory(category))}
            t={t}
          />
        )}

        {activeTab === 'orders' && (
          <OrdersTab
            lang={lang}
            isAdmin={isAdmin && isFirebaseAdmin}
            adminOrders={adminOrders}
            myOrders={myOrders}
            tables={tables}
            dishes={dishes}
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
            onUpdateStatus={handleUpdateOrderStatus}
            onFreeTable={handleFreeTable}
            onResetSummary={handleResetSummary}
            onGoToMenu={() => setActiveTab('menu')}
            t={t}
          />
        )}

        {activeTab === 'comments' && (
          <CommentsTab
            lang={lang}
            dishes={dishes}
            comments={comments}
            onAddComment={handleAddComment}
            t={t}
          />
        )}

        {activeTab === 'tables' && isAdmin && (
          <TablesTab
            lang={lang}
            tables={tables}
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
          tables={tables}
          isCloudCatalogReady={isCloudCatalogReady}
          onClose={() => setOrderingDish(null)}
          onConfirm={handleConfirmOrder}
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
          defaultCategory={addDishCategory || 'signature'}
          onClose={() => {
            setEditingDish(null);
            setAddDishCategory(null);
          }}
          onSave={handleSaveDish}
          t={t}
        />
      )}

      {(editingTable || showAddTable) && (
        <TableModal
          table={editingTable}
          existingNumbers={tables.map((tbl) => tbl.number)}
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
            <p className="text-xs text-neutral-300 leading-relaxed">
              {t.admin.deleteDishConfirm}
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeletingDishId(null)}
                className="px-3 py-1.5 rounded-lg border border-neutral-700 text-xs font-semibold text-neutral-300"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                onClick={handleDeleteDishConfirmed}
                className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold"
              >
                {t.common.delete}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
          }
            
