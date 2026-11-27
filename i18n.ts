import { DishBadge, Language, LocalizedText, OrderStatus, TasteTagId } from './types';

export interface Translations {
  brand: string;
  tagline: string;
  tabs: {
    home: string;
    menu: string;
    snacks: string;
    orders: string;
    comments: string;
    tables: string;
  };
  admin: {
    lock: string;
    unlock: string;
    unlocked: string;
    locked: string;
    enterPinTitle: string;
    enterPinSubtitle: string;
    wrongPin: string;
    pinHint: string;
    clear: string;
    cancel: string;
    unlockBtn: string;
    soundOn: string;
    soundOff: string;
    resetSummary: string;
    connectCloudBtn: string;
    cloudConnectedLabel: string;
    cloudRequiredTitle: string;
    cloudRequiredSub: string;
    notOwnerAccount: string;
    signOutOwner: string;
    seedCloudCatalog: string;
    catalogPendingTitle: string;
    catalogPendingSub: string;
    tableJustBooked: string;
  };
  home: {
    openOrders: string;
    soldOutItems: string;
    newComments: string;
    dailySummary: string;
    forTableCount: string;
    takeAwayCount: string;
    estimatedSales: string;
    currentlySoldOut: string;
    allAvailable: string;
    recentComments: string;
    noCommentsYet: string;
    browseMenu: string;
    browseSnacks: string;
    viewAllComments: string;
    guestLabel: string;
    myOrderStatusTitle: string;
    noCustomerOrdersTitle: string;
    noCustomerOrdersSub: string;
    orderReadyNow: string;
    heroTitle: string;
    heroSubtitle: string;
  };
  pwa: {
    buttonLabel: string;
    cardTitle: string;
    cardSub: string;
    modalTitle: string;
    iosStep1: string;
    iosStep2: string;
    androidStep1: string;
    androidStep2: string;
    gotIt: string;
    installNow: string;
  };
  menu: {
    searchPlaceholder: string;
    searchSnacksPlaceholder: string;
    addDish: string;
    addSnack: string;
    editDish: string;
    deleteDish: string;
    available: string;
    soldOut: string;
    markSoldOut: string;
    markAvailable: string;
    orderBtn: string;
    noDishesFound: string;
    noSnacksFound: string;
    categoryLabel: string;
    categoryMain: string;
    categorySnacks: string;
    badgeLabel: string;
    badgeNone: string;
    badges: Record<DishBadge, string>;
    dishNameLabel: string;
    dishNameTa: string;
    dishNameSi: string;
    dishDescLabel: string;
    dishDescTa: string;
    dishDescSi: string;
    priceLkrLabel: string;
    imageUrlLabel: string;
    saveDish: string;
    confirmDelete: string;
  };
  orderModal: {
    title: string;
    quantity: string;
    total: string;
    quickAddOns: string;
    addOnsApplied: string;
    tastePreferences: string;
    mentionTasteLabel: string;
    mentionTastePlaceholder: string;
    orderMode: string;
    forTable: string;
    takeAway: string;
    selectFreeTable: string;
    noFreeTables: string;
    tablePrefix: string;
    seatsLabel: string;
    customerName: string;
    customerNamePlaceholder: string;
    phoneNumber: string;
    phonePlaceholder: string;
    pickupNote: string;
    pickupPlaceholder: string;
    confirmOrder: string;
    orderPlacedSuccess: string;
    selectTableError: string;
    fillTakeAwayError: string;
  };
  tasteTags: Record<TasteTagId, string>;
  orders: {
    all: string;
    myOrdersHeading: string;
    statuses: Record<OrderStatus, string>;
    soundAlert: string;
    noOrders: string;
    noOrdersSub: string;
    noMyOrders: string;
    noMyOrdersSub: string;
    markPreparing: string;
    markReady: string;
    markCompleted: string;
    readyForPickup: string;
    readyToServe: string;
    freeTableBtn: string;
    tableFreed: string;
    qtyPrefix: string;
    pickupInfo: string;
    tableInfo: string;
    tasteLabel: string;
    addOnsLabel: string;
  };
  comments: {
    title: string;
    searchPlaceholder: string;
    selectDish: string;
    yourNameOptional: string;
    namePlaceholder: string;
    commentLabel: string;
    commentPlaceholder: string;
    postComment: string;
    anonymous: string;
    noCommentsForDish: string;
    noMatchingComments: string;
    commentPosted: string;
    writeSomethingError: string;
  };
  tables: {
    title: string;
    addTable: string;
    editTable: string;
    freeCountSuffix: string;
    totalSuffix: string;
    tableLabel: string;
    seatsUnit: string;
    free: string;
    occupied: string;
    markFree: string;
    markOccupied: string;
    editBtn: string;
    tableNumberLabel: string;
    seatCapacityLabel: string;
    saveTable: string;
    duplicateTableError: string;
    noTablesYet: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brand: 'AREA 21',
    tagline: 'Flame • Flavor • Freshly Made',
    tabs: {
      home: 'Home',
      menu: 'Menu',
      snacks: 'Snacks',
      orders: 'Orders',
      comments: 'Comments',
      tables: 'Tables',
    },
    admin: {
      lock: 'Lock Admin',
      unlock: 'Admin',
      unlocked: 'Admin Active',
      locked: 'Admin Locked',
      enterPinTitle: 'Admin PIN Access',
      enterPinSubtitle: 'Enter 4-digit owner PIN to manage menu, snacks, orders & tables',
      wrongPin: 'Incorrect PIN. Please try again.',
      pinHint: 'Owner PIN required',
      clear: 'Clear',
      cancel: 'Cancel',
      unlockBtn: 'Unlock',
      soundOn: 'Sound On',
      soundOff: 'Sound Off',
      resetSummary: 'Reset Day',
      connectCloudBtn: 'Sign in with Google (Owner)',
      cloudConnectedLabel: 'Cloud Sync Active',
      cloudRequiredTitle: 'Connect Owner Google Account',
      cloudRequiredSub: 'Sign in with the owner Google account to sync menu, orders & tables live.',
      notOwnerAccount: 'This Google account does not have owner permissions. Please switch to the owner account.',
      signOutOwner: 'Sign Out',
      seedCloudCatalog: 'Publish Starter Menu & Tables',
      catalogPendingTitle: 'Cloud Sync Ready to Activate',
      catalogPendingSub: 'Owner: unlock Admin (1234) and connect Google to publish live menu & tables.',
      tableJustBooked: 'That table was just booked. Please pick another free table.',
    },
    home: {
      openOrders: 'Open Orders',
      soldOutItems: 'Sold Out',
      newComments: 'Comments',
      dailySummary: 'Daily Summary',
      forTableCount: 'For Table',
      takeAwayCount: 'Take Away',
      estimatedSales: 'Est. Sales',
      currentlySoldOut: 'Currently Sold Out',
      allAvailable: 'All signature dishes are currently available.',
      recentComments: 'Recent Taste Notes',
      noCommentsYet: 'No taste comments posted yet.',
      browseMenu: 'Order Menu',
      browseSnacks: 'Order Snacks',
      viewAllComments: 'Add Taste Note',
      guestLabel: 'Guest',
      myOrderStatusTitle: 'Your Order Status',
      noCustomerOrdersTitle: 'Welcome to AREA 21',
      noCustomerOrdersSub: 'Choose fresh main dishes or crispy snacks for your table or take away.',
      orderReadyNow: 'Your order is Ready!',
      heroTitle: 'Taste the AREA',
      heroSubtitle: 'Signature plates, hot snacks, and fresh flavors crafted in black & gold.',
    },
    pwa: {
      buttonLabel: 'Install AREA 21 App',
      cardTitle: 'Save AREA 21 App',
      cardSub: 'Quick 1-tap access right from your phone home screen',
      modalTitle: 'Add AREA 21 to Home Screen',
      iosStep1: '1. Tap the Share button at the bottom of Safari.',
      iosStep2: '2. Scroll down and tap "Add to Home Screen", then tap Add.',
      androidStep1: '1. Tap the browser menu icon (⋮) in the top corner.',
      androidStep2: '2. Tap "Add to Home Screen" or "Install App" to save AREA 21.',
      gotIt: 'Got It',
      installNow: 'Install AREA 21 App',
    },
    menu: {
      searchPlaceholder: 'Search main dishes...',
      searchSnacksPlaceholder: 'Search snacks...',
      addDish: '+ Add Dish',
      addSnack: '+ Add Snack',
      editDish: 'Edit',
      deleteDish: 'Delete',
      available: 'Available',
      soldOut: 'Sold Out',
      markSoldOut: 'Mark Sold Out',
      markAvailable: 'Mark Available',
      orderBtn: 'Order',
      noDishesFound: 'No dishes match your search.',
      noSnacksFound: 'No snacks match your search.',
      categoryLabel: 'Category',
      categoryMain: 'Main Menu',
      categorySnacks: 'Snacks',
      badgeLabel: 'Highlight Tag',
      badgeNone: 'Standard',
      badges: {
        chefs_pick: "Chef's Pick",
        popular: 'Popular',
      },
      dishNameLabel: 'Item Name (English)',
      dishNameTa: 'Item Name (Tamil)',
      dishNameSi: 'Item Name (Sinhala)',
      dishDescLabel: 'Description (English)',
      dishDescTa: 'Description (Tamil)',
      dishDescSi: 'Description (Sinhala)',
      priceLkrLabel: 'Price (LKR)',
      imageUrlLabel: 'Photo URL (optional)',
      saveDish: 'Save Item',
      confirmDelete: 'Remove this item?',
    },
    orderModal: {
      title: 'Customize Order',
      quantity: 'Quantity',
      total: 'Total',
      quickAddOns: 'Quick Add-ons',
      addOnsApplied: 'Add-ons',
      tastePreferences: 'Taste Preferences',
      mentionTasteLabel: 'Mention your taste',
      mentionTastePlaceholder: 'E.g. Extra curry leaves, less oil, crispy...',
      orderMode: 'Dining Option',
      forTable: 'For Table',
      takeAway: 'Take Away',
      selectFreeTable: 'Select a Free Table',
      noFreeTables: 'All tables are currently occupied. Please choose Take Away.',
      tablePrefix: 'Table',
      seatsLabel: 'Seats',
      customerName: 'Your Name',
      customerNamePlaceholder: 'Enter full name',
      phoneNumber: 'Phone Number',
      phonePlaceholder: '07X XXX XXXX',
      pickupNote: 'Pickup Time / Note',
      pickupPlaceholder: 'E.g. 7:30 PM / Call on arrival',
      confirmOrder: 'Confirm Order',
      orderPlacedSuccess: 'Order sent to AREA 21 kitchen!',
      selectTableError: 'Please select an available table.',
      fillTakeAwayError: 'Please enter your name and phone number.',
    },
    tasteTags: {
      less_spicy: 'Less Spicy',
      medium_spicy: 'Medium Spicy',
      extra_spicy: 'Extra Spicy',
      no_onion: 'No Onion',
      less_cheese: 'Less Cheese',
    },
    orders: {
      all: 'All',
      myOrdersHeading: 'My Order Status',
      statuses: {
        new: 'New',
        preparing: 'Preparing',
        ready: 'Ready',
        completed: 'Completed',
      },
      soundAlert: 'Sound Alert',
      noOrders: 'No orders in this view',
      noOrdersSub: 'New table and take away orders will appear here.',
      noMyOrders: 'No orders placed yet',
      noMyOrdersSub: 'Order from Menu or Snacks to track your live kitchen status here.',
      markPreparing: 'Mark Preparing',
      markReady: 'Mark Ready',
      markCompleted: 'Mark Completed',
      readyForPickup: 'Ready for Pickup',
      readyToServe: 'Order Ready',
      freeTableBtn: 'Free Table',
      tableFreed: 'Table is now Free',
      qtyPrefix: 'Qty',
      pickupInfo: 'Pickup',
      tableInfo: 'Dine-In',
      tasteLabel: 'Taste',
      addOnsLabel: 'Add-ons',
    },
    comments: {
      title: 'Mention your taste',
      searchPlaceholder: 'Search dish or taste comments...',
      selectDish: 'Select Item',
      yourNameOptional: 'Your Name (optional)',
      namePlaceholder: 'Guest name',
      commentLabel: 'Mention your taste',
      commentPlaceholder: 'Share spice level, texture, or favorite pairing...',
      postComment: 'Post Feedback',
      anonymous: 'Guest',
      noCommentsForDish: 'No taste notes for this item yet.',
      noMatchingComments: 'No matching comments found.',
      commentPosted: 'Taste feedback posted!',
      writeSomethingError: 'Please write a taste comment first.',
    },
    tables: {
      title: 'Table Seating',
      addTable: '+ Add Table',
      editTable: 'Edit Table',
      freeCountSuffix: 'Free',
      totalSuffix: 'Total',
      tableLabel: 'Table',
      seatsUnit: 'Seats',
      free: 'Free',
      occupied: 'Occupied',
      markFree: 'Mark Free',
      markOccupied: 'Mark Occupied',
      editBtn: 'Edit',
      tableNumberLabel: 'Table Number',
      seatCapacityLabel: 'Seat Capacity',
      saveTable: 'Save Table',
      duplicateTableError: 'Table number already exists.',
      noTablesYet: 'No tables configured yet.',
    },
  },
  ta: {
    brand: 'AREA 21',
    tagline: 'நெருப்பு • சுவை • புத்தம் புதியது',
    tabs: {
      home: 'முகப்பு',
      menu: 'மெனு',
      snacks: 'தின்பண்டம்',
      orders: 'ஆர்டர்கள்',
      comments: 'கருத்துகள்',
      tables: 'மேசைகள்',
    },
    admin: {
      lock: 'பூட்டு',
      unlock: 'நிர்வாகம்',
      unlocked: 'நிர்வாகம் செயலில்',
      locked: 'பூட்டப்பட்டது',
      enterPinTitle: 'நிர்வாகி PIN அணுகல்',
      enterPinSubtitle: 'மெனு, தின்பண்டம், ஆர்டர்கள் மற்றும் மேசைகளை நிர்வகிக்க 4 இலக்க PIN ஐ உள்ளிடவும்',
      wrongPin: 'தவறான PIN. மீண்டும் முயற்சிக்கவும்.',
      pinHint: 'உரிமையாளர் PIN தேவை',
      clear: 'அழி',
      cancel: 'ரத்து',
      unlockBtn: 'திற',
      soundOn: 'ஒலி இயக்கம்',
      soundOff: 'ஒலி நிறுத்தம்',
      resetSummary: 'நாள் மீட்டமை',
      connectCloudBtn: 'Google மூலம் உள்நுழையவும் (உரிமையாளர்)',
      cloudConnectedLabel: 'கிளவுட் ஒத்திசைவு செயலில்',
      cloudRequiredTitle: 'உரிமையாளர் Google கணக்கை இணைக்கவும்',
      cloudRequiredSub: 'மெனு, ஆர்டர்கள் & மேசைகளை நேரடியாக நிர்வகிக்க உரிமையாளர் Google கணக்கில் உள்நுழையவும்.',
      notOwnerAccount: 'இந்த Google கணக்கிற்கு உரிமையாளர் அனுமதி இல்லை. உரிமையாளர் கணக்கிற்கு மாற்றவும்.',
      signOutOwner: 'வெளியேறு',
      seedCloudCatalog: 'தொடக்க மெனு & மேசைகளைப் பதிவிடு',
      catalogPendingTitle: 'கிளவுட் ஒத்திசைவு தொடங்கத் தயார்',
      catalogPendingSub: 'உரிமையாளர்: நேரடி மெனு & மேசைகளைப் பதிவிட நிர்வாகம் (1234) திறந்து Google ஐ இணைக்கவும்.',
      tableJustBooked: 'அந்த மேசை இப்போது முன்பதிவு செய்யப்பட்டது. வேறு காலி மேசையைத் தேர்ந்தெடுக்கவும்.',
    },
    home: {
      openOrders: 'திறந்த ஆர்டர்கள்',
      soldOutItems: 'தீர்ந்தவை',
      newComments: 'கருத்துகள்',
      dailySummary: 'தினசரி சுருக்கம்',
      forTableCount: 'மேசைக்கு',
      takeAwayCount: 'பார்சல்',
      estimatedSales: 'மொத்த விற்பனை',
      currentlySoldOut: 'தற்போது தீர்ந்துபோன உணவுகள்',
      allAvailable: 'அனைத்து சிறப்பு உணவுகளும் தற்போது கிடைக்கின்றன.',
      recentComments: 'சமீபத்திய சுவை கருத்துகள்',
      noCommentsYet: 'இதுவரை சுவை கருத்துகள் இல்லை.',
      browseMenu: 'மெனு ஆர்டர்',
      browseSnacks: 'தின்பண்டம் ஆர்டர்',
      viewAllComments: 'சுவை கருத்தைச் சேர்',
      guestLabel: 'விருந்தினர்',
      myOrderStatusTitle: 'உங்கள் ஆர்டர் நிலை',
      noCustomerOrdersTitle: 'AREA 21 வரவேற்கிறது',
      noCustomerOrdersSub: 'உங்கள் மேசைக்கு அல்லது பார்சலுக்கு புதிய உணவுகள் மற்றும் தின்பண்டங்களைத் தேர்ந்தெடுக்கவும்.',
      orderReadyNow: 'உங்கள் ஆர்டர் தயார்!',
      heroTitle: 'AREA சுவையை ருசியுங்கள்',
      heroSubtitle: 'சிறப்பு உணவுகள், சூடான தின்பண்டங்கள் மற்றும் புத்தம் புதிய சுவைகள்.',
    },
    pwa: {
      buttonLabel: 'AREA 21 செயலியை நிறுவு',
      cardTitle: 'AREA 21 செயலியைச் சேமிக்கவும்',
      cardSub: 'உங்கள் தொலைபேசி முகப்புத் திரையிலிருந்து ஒரே தட்டில் திறக்கவும்',
      modalTitle: 'AREA 21 ஐ முகப்புத் திரையில் சேர்க்கவும்',
      iosStep1: '1. Safari கீழ் பட்டியில் உள்ள Share பொத்தானைத் தட்டவும்.',
      iosStep2: '2. கீழே சென்று "Add to Home Screen" என்பதைத் தட்டி Add கொடுக்கவும்.',
      androidStep1: '1. உலாவி மேல் மூலையில் உள்ள மெனு (⋮) ஐத் தட்டவும்.',
      androidStep2: '2. AREA 21 ஐ சேமிக்க "Add to Home Screen" அல்லது "Install App" ஐத் தட்டவும்.',
      gotIt: 'புரிந்தது',
      installNow: 'AREA 21 செயலியை நிறுவு',
    },
    menu: {
      searchPlaceholder: 'உணவுகளைத் தேடுங்கள்...',
      searchSnacksPlaceholder: 'தின்பண்டங்களைத் தேடுங்கள்...',
      addDish: '+ உணவு சேர்',
      addSnack: '+ தின்பண்டம் சேர்',
      editDish: 'திருத்து',
      deleteDish: 'நீக்கு',
      available: 'கிடைக்கும்',
      soldOut: 'தீர்ந்துவிட்டது',
      markSoldOut: 'தீர்ந்ததாக மாற்று',
      markAvailable: 'கிடைக்கும் என மாற்று',
      orderBtn: 'ஆர்டர்',
      noDishesFound: 'உங்கள் தேடலுக்கு உணவுகள் இல்லை.',
      noSnacksFound: 'உங்கள் தேடலுக்கு தின்பண்டங்கள் இல்லை.',
      categoryLabel: 'பிரிவு',
      categoryMain: 'முதன்மை மெனு',
      categorySnacks: 'தின்பண்டங்கள்',
      badgeLabel: 'சிறப்பு அடையாளம்',
      badgeNone: 'சாதாரணம்',
      badges: {
        chefs_pick: 'சமையல்காரர் தேர்வு',
        popular: 'பிரபலம்',
      },
      dishNameLabel: 'உணவின் பெயர் (ஆங்கிலம்)',
      dishNameTa: 'உணவின் பெயர் (தமிழ்)',
      dishNameSi: 'உணவின் பெயர் (சிங்களம்)',
      dishDescLabel: 'விளக்கம் (ஆங்கிலம்)',
      dishDescTa: 'விளக்கம் (தமிழ்)',
      dishDescSi: 'விளக்கம் (சிங்களம்)',
      priceLkrLabel: 'விலை (LKR)',
      imageUrlLabel: 'புகைப்பட இணைப்பு (விருப்பம்)',
      saveDish: 'சேமி',
      confirmDelete: 'இந்த உணவை நீக்கவா?',
    },
    orderModal: {
      title: 'ஆர்டரை அமைக்கவும்',
      quantity: 'எண்ணிக்கை',
      total: 'மொத்தம்',
      quickAddOns: 'கூடுதல் சேர்க்கைகள்',
      addOnsApplied: 'சேர்க்கைகள்',
      tastePreferences: 'சுவை விருப்பங்கள்',
      mentionTasteLabel: 'உங்கள் சுவையைக் குறிப்பிடவும்',
      mentionTastePlaceholder: 'எ.கா. கூடுதல் கறிவேப்பிலை, குறைந்த எண்ணெய்...',
      orderMode: 'உணவு வகை',
      forTable: 'மேசைக்கு',
      takeAway: 'பார்சல்',
      selectFreeTable: 'காலியாக உள்ள மேசையைத் தேர்ந்தெடுக்கவும்',
      noFreeTables: 'தற்போது எல்லா மேசைகளும் நிரம்பியுள்ளன. பார்சல் வகையைத் தேர்ந்தெடுக்கவும்.',
      tablePrefix: 'மேசை',
      seatsLabel: 'இருக்கைகள்',
      customerName: 'உங்கள் பெயர்',
      customerNamePlaceholder: 'முழுப் பெயரை உள்ளிடவும்',
      phoneNumber: 'தொலைபேசி எண்',
      phonePlaceholder: '07X XXX XXXX',
      pickupNote: 'எடுக்கும் நேரம் / குறிப்பு',
      pickupPlaceholder: 'எ.கா. இரவு 7:30 / வந்ததும் அழைக்கவும்',
      confirmOrder: 'ஆர்டரை உறுதி செய்',
      orderPlacedSuccess: 'ஆர்டர் AREA 21 சமையலறைக்கு அனுப்பப்பட்டது!',
      selectTableError: 'தயவுசெய்து காலியான மேசையைத் தேர்ந்தெடுக்கவும்.',
      fillTakeAwayError: 'உங்கள் பெயர் மற்றும் தொலைபேசி எண்ணை உள்ளிடவும்.',
    },
    tasteTags: {
      less_spicy: 'குறைந்த காரம்',
      medium_spicy: 'மிதமான காரம்',
      extra_spicy: 'அதிக காரம்',
      no_onion: 'வெங்காயம் வேண்டாம்',
      less_cheese: 'குறைந்த சீஸ்',
    },
    orders: {
      all: 'அனைத்தும்',
      myOrdersHeading: 'எனது ஆர்டர் நிலை',
      statuses: {
        new: 'புதியவை',
        preparing: 'தயாராகிறது',
        ready: 'தயார்',
        completed: 'முடிந்தது',
      },
      soundAlert: 'ஒலி எச்சரிக்கை',
      noOrders: 'இந்தப் பிரிவில் ஆர்டர்கள் இல்லை',
      noOrdersSub: 'புதிய மேசை மற்றும் பார்சல் ஆர்டர்கள் இங்கே தோன்றும்.',
      noMyOrders: 'நீங்கள் இன்னும் ஆர்டர் செய்யவில்லை',
      noMyOrdersSub: 'உங்கள் ஆர்டர் நிலையை இங்கே காண மெனு அல்லது தின்பண்டத்திலிருந்து ஆர்டர் செய்யவும்.',
      markPreparing: 'தயாரிப்பில் மாற்று',
      markReady: 'தயாராக மாற்று',
      markCompleted: 'முடிந்ததாக மாற்று',
      readyForPickup: 'எடுத்துச் செல்லத் தயார்',
      readyToServe: 'ஆர்டர் தயார்',
      freeTableBtn: 'மேசையை காலி செய்',
      tableFreed: 'மேசை இப்போது காலியாக உள்ளது',
      qtyPrefix: 'எண்',
      pickupInfo: 'பார்சல்',
      tableInfo: 'மேசை',
      tasteLabel: 'சுவை',
      addOnsLabel: 'சேர்க்கைகள்',
    },
    comments: {
      title: 'உங்கள் சுவையைக் குறிப்பிடவும்',
      searchPlaceholder: 'உணவு அல்லது சுவை கருத்துகளைத் தேடுங்கள்...',
      selectDish: 'உணவைத் தேர்ந்தெடுக்கவும்',
      yourNameOptional: 'உங்கள் பெயர் (விருப்பம்)',
      namePlaceholder: 'விருந்தினர் பெயர்',
      commentLabel: 'உங்கள் சுவையைக் குறிப்பிடவும்',
      commentPlaceholder: 'காரம், சுவை அல்லது உங்கள் அனுபவத்தைப் பகிரவும்...',
      postComment: 'கருத்தைப் பதிவிடு',
      anonymous: 'விருந்தினர்',
      noCommentsForDish: 'இந்த உணவுக்கு இதுவரை கருத்துகள் இல்லை.',
      noMatchingComments: 'பொருத்தமான கருத்துகள் இல்லை.',
      commentPosted: 'சுவை கருத்து பதிவிடப்பட்டது!',
      writeSomethingError: 'முதலில் சுவை கருத்தை உள்ளிடவும்.',
    },
    tables: {
      title: 'மேசை இருக்கைகள்',
      addTable: '+ மேசை சேர்',
      editTable: 'மேசையைத் திருத்து',
      freeCountSuffix: 'காலி',
      totalSuffix: 'மொத்தம்',
      tableLabel: 'மேசை',
      seatsUnit: 'இருக்கைகள்',
      free: 'காலி',
      occupied: 'நிரம்பியது',
      markFree: 'காலியாக மாற்று',
      markOccupied: 'நிரம்பியதாக மாற்று',
      editBtn: 'திருத்து',
      tableNumberLabel: 'மேசை எண்',
      seatCapacityLabel: 'இருக்கை எண்ணிக்கை',
      saveTable: 'மேசையைச் சேமி',
      duplicateTableError: 'இந்த மேசை எண் ஏற்கனவே உள்ளது.',
      noTablesYet: 'இதுவரை மேசைகள் சேர்க்கப்படவில்லை.',
    },
  },
  si: {
    brand: 'AREA 21',
    tagline: 'ගිනි දැල් • රසය • නැවුම් බව',
    tabs: {
      home: 'මුල් පිටුව',
      menu: 'මෙනුව',
      snacks: 'කෙටි ආහාර',
      orders: 'ඇණවුම්',
      comments: 'අදහස්',
      tables: 'මේස',
    },
    admin: {
      lock: 'අගුළු දමන්න',
      unlock: 'පාලනය',
      unlocked: 'පාලනය සක්‍රියයි',
      locked: 'අගුළු දමා ඇත',
      enterPinTitle: 'පාලක PIN ප්‍රවේශය',
      enterPinSubtitle: 'මෙනුව, කෙටි ආහාර, ඇණවුම් සහ මේස කළමනාකරණයට අංක 4 PIN අංකය ඇතුළත් කරන්න',
      wrongPin: 'වැරදි PIN අංකයකි. නැවත උත්සාහ කරන්න.',
      pinHint: 'හිමිකරු PIN අවශ්‍යයි',
      clear: 'මකන්න',
      cancel: 'අවලංගු',
      unlockBtn: 'විවෘත කරන්න',
      soundOn: 'ශබ්දය සක්‍රියයි',
      soundOff: 'ශබ්දය අක්‍රියයි',
      resetSummary: 'දිනය යළි සකසන්න',
      connectCloudBtn: 'Google සමඟ පිවිසෙන්න (හිමිකරු)',
      cloudConnectedLabel: 'ක්ලවුඩ් සමමුහුර්තකරණය සක්‍රියයි',
      cloudRequiredTitle: 'හිමිකරු Google ගිණුම සම්බන්ධ කරන්න',
      cloudRequiredSub: 'මෙනුව, ඇණවුම් සහ මේස සජීවීව කළමනාකරණයට හිමිකරු Google ගිණුමෙන් පිවිසෙන්න.',
      notOwnerAccount: 'මෙම Google ගිණුමට හිමිකරු අවසර නොමැත. කරුණාකර හිමිකරු ගිණුමට මාරු වන්න.',
      signOutOwner: 'පිටවන්න',
      seedCloudCatalog: 'ආරම්භක මෙනුව සහ මේස ප්‍රකාශයට පත් කරන්න',
      catalogPendingTitle: 'ක්ලවුඩ් සමමුහුර්තකරණය සූදානම්',
      catalogPendingSub: 'හිමිකරු: සජීවී මෙනුව සහ මේස සක්‍රිය කිරීමට පාලනය (1234) විවෘත කර Google සම්බන්ධ කරන්න.',
      tableJustBooked: 'එම මේසය දැන් වෙන් කර ඇත. කරුණාකර වෙනත් හිස් මේසයක් තෝරන්න.',
    },
    home: {
      openOrders: 'විවෘත ඇණවුම්',
      soldOutItems: 'අවසන් වූ',
      newComments: 'අදහස්',
      dailySummary: 'දෛනික සාරාංශය',
      forTableCount: 'මේසය සඳහා',
      takeAwayCount: 'රැගෙන යාමට',
      estimatedSales: 'ඇස්තමේන්තු විකුණුම්',
      currentlySoldOut: 'දැනට අවසන් වූ ආහාර',
      allAvailable: 'සියලුම විශේෂ ආහාර දැනට ලබා ගත හැක.',
      recentComments: 'මෑත රස අදහස්',
      noCommentsYet: 'තවමත් රස අදහස් පළ කර නැත.',
      browseMenu: 'මෙනුවෙන් ඇණවුම්',
      browseSnacks: 'කෙටි ආහාර ඇණවුම්',
      viewAllComments: 'රස අදහසක් එක් කරන්න',
      guestLabel: 'අමුත්තා',
      myOrderStatusTitle: 'ඔබේ ඇණවුම් තත්ත්වය',
      noCustomerOrdersTitle: 'AREA 21 වෙත සාදරයෙන් පිළිගනිමු',
      noCustomerOrdersSub: 'මේසය සඳහා හෝ රැගෙන යාමට නැවුම් ප්‍රධාන ආහාර හෝ කෙටි ආහාර තෝරන්න.',
      orderReadyNow: 'ඔබේ ඇණවුම සූදානම්!',
      heroTitle: 'AREA රස විඳින්න',
      heroSubtitle: 'විශේෂ ප්‍රධාන ආහාර, උණුසුම් කෙටි ආහාර සහ නැවුම් රසයන්.',
    },
    pwa: {
      buttonLabel: 'AREA 21 යෙදුම ස්ථාපනය',
      cardTitle: 'AREA 21 යෙදුම සුරකින්න',
      cardSub: 'ඔබේ දුරකථනයේ මුල් තිරයෙන් එක් තට්ටු කිරීමකින් පිවිසෙන්න',
      modalTitle: 'AREA 21 මුල් තිරයට එක් කරන්න',
      iosStep1: '1. Safari පහළ තීරුවේ Share බොත්තම තට්ටු කරන්න.',
      iosStep2: '2. පහළට ගොස් "Add to Home Screen" තෝරා Add තට්ටු කරන්න.',
      androidStep1: '1. බ්‍රව්සරයේ ඉහළ කෙළවරේ ඇති මෙනු (⋮) අයිකනය තට්ටු කරන්න.',
      androidStep2: '2. AREA 21 සුරැකීමට "Add to Home Screen" හෝ "Install App" තට්ටු කරන්න.',
      gotIt: 'තේරුණා',
      installNow: 'AREA 21 යෙදුම ස්ථාපනය',
    },
    menu: {
      searchPlaceholder: 'ආහාර සොයන්න...',
      searchSnacksPlaceholder: 'කෙටි ආහාර සොයන්න...',
      addDish: '+ ආහාරයක් එක් කරන්න',
      addSnack: '+ කෙටි ආහාරයක් එක් කරන්න',
      editDish: 'සංස්කරණය',
      deleteDish: 'මකන්න',
      available: 'ලබා ගත හැක',
      soldOut: 'අවසන්',
      markSoldOut: 'අවසන් ලෙස සලකුණු කරන්න',
      markAvailable: 'ලබා ගත හැකි ලෙස සලකුණු කරන්න',
      orderBtn: 'ඇණවුම්',
      noDishesFound: 'ඔබගේ සෙවුමට ගැලපෙන ආහාර නොමැත.',
      noSnacksFound: 'ඔබගේ සෙවුමට ගැලපෙන කෙටි ආහාර නොමැත.',
      categoryLabel: 'වර්ගය',
      categoryMain: 'ප්‍රධාන මෙනුව',
      categorySnacks: 'කෙටි ආහාර',
      badgeLabel: 'විශේෂ සලකුණ',
      badgeNone: 'සාමාන්‍ය',
      badges: {
        chefs_pick: 'සූපවේදී තේරීම',
        popular: 'ජනප්‍රිය',
      },
      dishNameLabel: 'ආහාරයේ නම (ඉංග්‍රීසි)',
      dishNameTa: 'ආහාරයේ නම (දෙමළ)',
      dishNameSi: 'ආහාරයේ නම (සිංහල)',
      dishDescLabel: 'විස්තරය (ඉංග්‍රීසි)',
      dishDescTa: 'විස්තරය (දෙමළ)',
      dishDescSi: 'විස්තරය (සිංහල)',
      priceLkrLabel: 'මිල (LKR)',
      imageUrlLabel: 'ඡායාරූප සබැඳිය (විකල්ප)',
      saveDish: 'සුරකින්න',
      confirmDelete: 'මෙම අයිතමය ඉවත් කරන්නද?',
    },
    orderModal: {
      title: 'ඇණවුම සකසන්න',
      quantity: 'ප්‍රමාණය',
      total: 'මුළු මුදල',
      quickAddOns: 'අමතර එකතු කිරීම්',
      addOnsApplied: 'අමතර',
      tastePreferences: 'රස තේරීම්',
      mentionTasteLabel: 'ඔබේ රසය සඳහන් කරන්න',
      mentionTastePlaceholder: 'උදා. වැඩි කරපිංචා, තෙල් අඩුවෙන්...',
      orderMode: 'ඇණවුම් ක්‍රමය',
      forTable: 'මේසය සඳහා',
      takeAway: 'රැගෙන යාමට',
      selectFreeTable: 'හිස් මේසයක් තෝරන්න',
      noFreeTables: 'දැනට සියලුම මේස පිරී ඇත. කරුණාකර රැගෙන යාම තෝරන්න.',
      tablePrefix: 'මේසය',
      seatsLabel: 'ආසන',
      customerName: 'ඔබේ නම',
      customerNamePlaceholder: 'සම්පූර්ණ නම ඇතුළත් කරන්න',
      phoneNumber: 'දුරකථන අංකය',
      phonePlaceholder: '07X XXX XXXX',
      pickupNote: 'රැගෙන යන වේලාව / සටහන',
      pickupPlaceholder: 'උදා. ප.ව. 7:30 / පැමිණි විට අමතන්න',
      confirmOrder: 'ඇණවුම තහවුරු කරන්න',
      orderPlacedSuccess: 'ඇණවුම AREA 21 මුළුතැන්ගෙයට යවන ලදී!',
      selectTableError: 'කරුණාකර හිස් මේසයක් තෝරන්න.',
      fillTakeAwayError: 'කරුණාකර ඔබේ නම සහ දුරකථන අංකය ඇතුළත් කරන්න.',
    },
    tasteTags: {
      less_spicy: 'සැර අඩු',
      medium_spicy: 'මධ්‍යම සැර',
      extra_spicy: 'වැඩි සැර',
      no_onion: 'ළූණු එපා',
      less_cheese: 'චීස් අඩු',
    },
    orders: {
      all: 'සියල්ල',
      myOrdersHeading: 'මගේ ඇණවුම් තත්ත්වය',
      statuses: {
        new: 'නව',
        preparing: 'සූදානම් වෙමින්',
        ready: 'සූදානම්',
        completed: 'සම්පූර්ණයි',
      },
      soundAlert: 'ශබ්ද ඇඟවීම',
      noOrders: 'මෙම කොටසේ ඇණවුම් නොමැත',
      noOrdersSub: 'නව මේස සහ රැගෙන යන ඇණවුම් මෙහි දිස්වනු ඇත.',
      noMyOrders: 'තවම ඇණවුම් කර නැත',
      noMyOrdersSub: 'මුළුතැන්ගෙයි තත්ත්වය බැලීමට මෙනුවෙන් හෝ කෙටි ආහාර වලින් ඇණවුම් කරන්න.',
      markPreparing: 'සූදානම් වෙමින් ලෙස',
      markReady: 'සූදානම් ලෙස',
      markCompleted: 'සම්පූර්ණ ලෙස',
      readyForPickup: 'රැගෙන යාමට සූදානම්',
      readyToServe: 'ඇණවුම සූදානම්',
      freeTableBtn: 'මේසය හිස් කරන්න',
      tableFreed: 'මේසය දැන් හිස් කර ඇත',
      qtyPrefix: 'ප්‍රමාණය',
      pickupInfo: 'රැගෙන යාම',
      tableInfo: 'මේසය',
      tasteLabel: 'රසය',
      addOnsLabel: 'අමතර',
    },
    comments: {
      title: 'ඔබේ රසය සඳහන් කරන්න',
      searchPlaceholder: 'ආහාර හෝ රස අදහස් සොයන්න...',
      selectDish: 'ආහාරය තෝරන්න',
      yourNameOptional: 'ඔබේ නම (විකල්ප)',
      namePlaceholder: 'අමුත්තාගේ නම',
      commentLabel: 'ඔබේ රසය සඳහන් කරන්න',
      commentPlaceholder: 'සැර ප්‍රමාණය, රසය හෝ ඔබේ අදහස බෙදා ගන්න...',
      postComment: 'අදහස පළ කරන්න',
      anonymous: 'අමුත්තා',
      noCommentsForDish: 'මෙම අයිතමය සඳහා තවම අදහස් නොමැත.',
      noMatchingComments: 'ගැලපෙන අදහස් හමු නොවීය.',
      commentPosted: 'රස අදහස පළ කරන ලදී!',
      writeSomethingError: 'කරුණාකර පළමුව රස අදහසක් ලියන්න.',
    },
    tables: {
      title: 'මේස සහ ආසන',
      addTable: '+ මේසයක් එක් කරන්න',
      editTable: 'මේසය සංස්කරණය',
      freeCountSuffix: 'හිස්',
      totalSuffix: 'මුළු',
      tableLabel: 'මේසය',
      seatsUnit: 'ආසන',
      free: 'හිස්',
      occupied: 'පිරී ඇත',
      markFree: 'හිස් ලෙස සලකුණු කරන්න',
      markOccupied: 'පිරී ඇති ලෙස සලකුණු කරන්න',
      editBtn: 'සංස්කරණය',
      tableNumberLabel: 'මේස අංකය',
      seatCapacityLabel: 'ආසන ගණන',
      saveTable: 'මේසය සුරකින්න',
      duplicateTableError: 'මෙම මේස අංකය දැනටමත් පවතී.',
      noTablesYet: 'තවමත් මේස එක් කර නැත.',
    },
  },
};

export function formatLKR(amount: number): string {
  return `LKR ${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function getLocalizedValue(text: LocalizedText, lang: Language): string {
  return text[lang] || text.en || text.ta || text.si || '';
}

export function formatTimeAgo(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
