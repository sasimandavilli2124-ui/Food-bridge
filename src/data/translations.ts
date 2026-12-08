import { LanguageCode } from '../types';

export const LANGUAGE_LABELS: Record<LanguageCode, string> = {
  en: 'English',
  te: 'తెలుగు',
  hi: 'हिन्दी',
};

export interface TranslationDictionary {
  brandName: string;
  tagline: string;
  nav: {
    home: string;
    availableFood: string;
    donateFood: string;
    tracking: string;
    history: string;
    about: string;
    contact: string;
    dashboard: string;
    login: string;
    register: string;
    logout: string;
    requestFood: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    donateCta: string;
    browseCta: string;
    demoNote: string;
  };
  stats: {
    title: string;
    badge: string;
    mealsDonated: string;
    foodSaved: string;
    activeDonors: string;
    registeredNgos: string;
    completedDonations: string;
  };
  howItWorks: {
    title: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;
  };
  featured: {
    title: string;
    subtitle: string;
    viewAll: string;
    requestBtn: string;
    detailsBtn: string;
  };
  status: {
    Available: string;
    Requested: string;
    Accepted: string;
    Rejected: string;
    'Pickup Scheduled': string;
    Completed: string;
    'Expiry Warning': string;
    Expired: string;
    Pending: string;
    Assigned: string;
    'En Route': string;
    'Picked Up': string;
    Delivered: string;
  };
  categories: {
    All: string;
    Vegetarian: string;
    'Non-Vegetarian': string;
    Snacks: string;
    Fruits: string;
  };
  forms: {
    foodName: string;
    category: string;
    description: string;
    quantity: string;
    unit: string;
    foodImage: string;
    qualityDetails: string;
    freshnessDetails: string;
    preparedDate: string;
    expiryDate: string;
    donorName: string;
    contactNumber: string;
    state: string;
    district: string;
    city: string;
    pickupAddress: string;
    useGps: string;
    submitDonation: string;
    fullName: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword: string;
    role: string;
    address: string;
    loginBtn: string;
    registerBtn: string;
    requestedQuantity: string;
    reason: string;
    preferredPickup: string;
    submitRequest: string;
  };
  dashboards: {
    donorTitle: string;
    ngoTitle: string;
    volunteerTitle: string;
    adminTitle: string;
    totalDonations: string;
    availableDonations: string;
    pendingRequests: string;
    acceptedRequests: string;
    completedDonations: string;
    expiringDonations: string;
    availableFood: string;
    requestedDonations: string;
    receivedDonations: string;
    assignedActivities: string;
    pendingAssignments: string;
    completedAssignments: string;
    totalUsers: string;
    totalDonors: string;
    totalNgos: string;
    totalVolunteers: string;
    accept: string;
    reject: string;
    schedulePickup: string;
    markCompleted: string;
    downloadCsv: string;
    resetDemo: string;
  };
  notifications: {
    title: string;
    empty: string;
    markAllRead: string;
  };
  messages: {
    requiredField: string;
    invalidEmail: string;
    invalidPhone: string;
    passwordMismatch: string;
    passwordTooShort: string;
    donationCreated: string;
    requestSubmitted: string;
    requestAccepted: string;
    requestRejected: string;
    expiredBlocked: string;
    insufficientQty: string;
    loginSuccess: string;
    invalidCredentials: string;
    demoResetSuccess: string;
    reviewSubmitted: string;
    contactSent: string;
  };
  common: {
    searchPlaceholder: string;
    filterByLocation: string;
    allLocations: string;
    expiresIn: string;
    expiredLabel: string;
    darkMode: string;
    lightMode: string;
    language: string;
    noResults: string;
    viewMap: string;
    close: string;
    save: string;
    cancel: string;
    remove: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  en: {
    brandName: 'FoodBridge',
    tagline: 'Connecting Extra Food with People in Need',
    nav: {
      home: 'Home',
      availableFood: 'Available Food',
      donateFood: 'Donate Food',
      tracking: 'Tracking',
      history: 'History',
      about: 'About Us',
      contact: 'Contact',
      dashboard: 'Dashboard',
      login: 'Login',
      register: 'Register',
      logout: 'Logout',
      requestFood: 'Request Food',
    },
    hero: {
      kicker: 'Community Food Rescue Network',
      title: 'Share Food, Spread Hope.',
      subtitle:
        'FoodBridge connects surplus cooked meals, fresh produce, and bakery items from donors directly with verified NGOs, community shelters, and volunteer coordinators before good food goes to waste.',
      donateCta: 'Donate Now',
      browseCta: 'Browse Available Food',
      demoNote: 'Interactive College Project Demonstration with Live Sample Data',
    },
    stats: {
      title: 'Community Impact Overview',
      badge: 'Sample Demonstration Data',
      mealsDonated: 'Total Meals Donated',
      foodSaved: 'Total Food Saved (kg)',
      activeDonors: 'Total Active Donors',
      registeredNgos: 'Registered NGOs',
      completedDonations: 'Completed Donations',
    },
    howItWorks: {
      title: 'How FoodBridge Works',
      subtitle: 'A transparent four-step workflow from surplus kitchen to community table.',
      step1Title: '01. List Surplus Food',
      step1Desc:
        'Donors enter food category, quantity, freshness, expiry window, and pickup address in under two minutes.',
      step2Title: '02. NGOs Browse & Request',
      step2Desc:
        'Verified NGOs search nearby available donations by category and city, then submit quantity-checked requests.',
      step3Title: '03. Approve & Coordinate',
      step3Desc:
        'Donors receive instant in-app notifications to approve requests and schedule direct pickup—or assign a volunteer.',
      step4Title: '04. Track to Completion',
      step4Desc:
        'Both parties track pickup milestones live, log completed deliveries, and record community feedback.',
    },
    featured: {
      title: 'Recently Listed Surplus Food',
      subtitle: 'Browse active demonstration donations ready for NGO pickup coordination.',
      viewAll: 'View All Available Food',
      requestBtn: 'Request Food',
      detailsBtn: 'View Details',
    },
    status: {
      Available: 'Available',
      Requested: 'Requested',
      Accepted: 'Accepted',
      Rejected: 'Rejected',
      'Pickup Scheduled': 'Pickup Scheduled',
      Completed: 'Completed',
      'Expiry Warning': 'Expiry Warning',
      Expired: 'Expired',
      Pending: 'Pending',
      Assigned: 'Assigned',
      'En Route': 'En Route',
      'Picked Up': 'Picked Up',
      Delivered: 'Delivered',
    },
    categories: {
      All: 'All Categories',
      Vegetarian: 'Vegetarian',
      'Non-Vegetarian': 'Non-Vegetarian',
      Snacks: 'Snacks',
      Fruits: 'Fruits',
    },
    forms: {
      foodName: 'Food Name',
      category: 'Food Category',
      description: 'Food Description',
      quantity: 'Quantity',
      unit: 'Unit',
      foodImage: 'Food Image Upload',
      qualityDetails: 'Food Quality & Hygiene Details',
      freshnessDetails: 'Freshness & Storage Condition',
      preparedDate: 'Preparation / Collection Time',
      expiryDate: 'Expiry Date & Time',
      donorName: 'Donor / Organization Name',
      contactNumber: 'Contact Number',
      state: 'State',
      district: 'District',
      city: 'City / Town',
      pickupAddress: 'Full Pickup Address',
      useGps: 'Use Current GPS Location',
      submitDonation: 'Publish Food Donation',
      fullName: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      role: 'Select User Role',
      address: 'Full Address',
      loginBtn: 'Sign In',
      registerBtn: 'Create Account',
      requestedQuantity: 'Requested Quantity',
      reason: 'Reason for Requesting Food',
      preferredPickup: 'Preferred Pickup Time',
      submitRequest: 'Send Donation Request',
    },
    dashboards: {
      donorTitle: 'Donor Dashboard',
      ngoTitle: 'NGO / Receiver Dashboard',
      volunteerTitle: 'Volunteer Dashboard',
      adminTitle: 'Admin Control Dashboard',
      totalDonations: 'Total Donations',
      availableDonations: 'Available Donations',
      pendingRequests: 'Pending Requests',
      acceptedRequests: 'Accepted Requests',
      completedDonations: 'Completed Donations',
      expiringDonations: 'Expiring Soon',
      availableFood: 'Available Food Listings',
      requestedDonations: 'Requested Donations',
      receivedDonations: 'Received Donations',
      assignedActivities: 'Assigned Activities',
      pendingAssignments: 'Pending Pickups',
      completedAssignments: 'Completed Deliveries',
      totalUsers: 'Total Users',
      totalDonors: 'Total Donors',
      totalNgos: 'Total NGOs',
      totalVolunteers: 'Total Volunteers',
      accept: 'Accept',
      reject: 'Reject',
      schedulePickup: 'Schedule Pickup',
      markCompleted: 'Mark Completed',
      downloadCsv: 'Download CSV Report',
      resetDemo: 'Reset Demo Data',
    },
    notifications: {
      title: 'Notifications',
      empty: 'No notifications right now.',
      markAllRead: 'Mark all read',
    },
    messages: {
      requiredField: 'Please fill in all required fields accurately.',
      invalidEmail: 'Please enter a valid email address.',
      invalidPhone: 'Please enter a valid 10-digit phone number.',
      passwordMismatch: 'Passwords do not match.',
      passwordTooShort: 'Password must be at least 6 characters.',
      donationCreated: 'Food donation published and visible on Available Food.',
      requestSubmitted: 'Donation request sent to the donor.',
      requestAccepted: 'Request accepted. Coordinate pickup details with the NGO.',
      requestRejected: 'Request declined and NGO notified.',
      expiredBlocked: 'This donation has expired or is unavailable for request.',
      insufficientQty: 'Requested quantity exceeds available quantity.',
      loginSuccess: 'Signed in successfully.',
      invalidCredentials: 'Invalid email or password. Try a demo account below.',
      demoResetSuccess: 'All demonstration records have been restored to initial defaults.',
      reviewSubmitted: 'Thank you. Your rating and review have been recorded.',
      contactSent: 'Message received. Thank you for reaching out to FoodBridge.',
    },
    common: {
      searchPlaceholder: 'Search by food name, donor, or description...',
      filterByLocation: 'Filter by Location',
      allLocations: 'All Cities',
      expiresIn: 'Expires',
      expiredLabel: 'Expired',
      darkMode: 'Dark mode',
      lightMode: 'Light mode',
      language: 'Language',
      noResults: 'No matching food donations found.',
      viewMap: 'Open Location Map',
      close: 'Close',
      save: 'Save Changes',
      cancel: 'Cancel',
      remove: 'Remove',
    },
  },
  te: {
    brandName: 'FoodBridge',
    tagline: 'అదనపు ఆహారాన్ని అవసరమైన వారికి చేర్చే వేదిక',
    nav: {
      home: 'హోమ్',
      availableFood: 'అందుబాటులో ఉన్న ఆహారం',
      donateFood: 'ఆహార దానం',
      tracking: 'ట్రాకింగ్',
      history: 'చరిత్ర',
      about: 'మా గురించి',
      contact: 'సంప్రదించండి',
      dashboard: 'డ్యాష్‌బోర్డ్',
      login: 'లాగిన్',
      register: 'నమోదు',
      logout: 'లాగౌట్',
      requestFood: 'ఆహారం అభ్యర్థించండి',
    },
    hero: {
      kicker: 'సమాజ ఆహార సహాయ నెట్‌వర్క్',
      title: 'ఆహారాన్ని పంచండి, ఆశను నింపండి.',
      subtitle:
        'FoodBridge దాతల వద్ద మిగిలిన తాజా ఆహారాన్ని, పండ్లను మరియు వంటకాలను వృథా కాకుండా నమోదిత NGOలు మరియు వాలంటీర్ల ద్వారా అవసరమైన వారికి చేర్చుతుంది.',
      donateCta: 'ఇప్పుడే దానం చేయండి',
      browseCta: 'అందుబాటులో ఉన్న ఆహారం చూడండి',
      demoNote: 'కళాశాల ప్రాజెక్ట్ ప్రదర్శన — నమూనా డేటాతో లైవ్ డెమో',
    },
    stats: {
      title: 'సమాజ ప్రభావ గణాంకాలు',
      badge: 'నమూనా ప్రదర్శన డేటా',
      mealsDonated: 'దానం చేసిన భోజనాలు',
      foodSaved: 'ఆదా చేసిన ఆహారం (కిలోలు)',
      activeDonors: 'క్రియాశీల దాతలు',
      registeredNgos: 'నమోదిత NGOలు',
      completedDonations: 'పూర్తయిన దానాలు',
    },
    howItWorks: {
      title: 'FoodBridge ఎలా పనిచేస్తుంది',
      subtitle: 'దాత వంటశాల నుండి అవసరమైన వారి వరకు నాలుగు దశల పారదర్శక విధానం.',
      step1Title: '01. ఆహార వివరాలు నమోదు',
      step1Desc: 'దాతలు ఆహార రకం, పరిమాణం, తాజాదనం, గడువు సమయం మరియు చిరునామాను నమోదు చేస్తారు.',
      step2Title: '02. NGO శోధన & అభ్యర్థన',
      step2Desc: 'NGOలు నగరం మరియు వర్గం వారీగా ఆహారాన్ని వెతికి అవసరమైన పరిమాణాన్ని అభ్యర్థిస్తాయి.',
      step3Title: '03. ఆమోదం & సమన్వయం',
      step3Desc: 'దాతలు నోటిఫికేషన్ పొంది అభ్యర్థనను ఆమోదించి పికప్ సమయాన్ని ఖరారు చేస్తారు.',
      step4Title: '04. ట్రాకింగ్ & పూర్తి',
      step4Desc: 'పికప్ నుండి డెలివరీ వరకు ప్రతి దశను లైవ్‌లో ట్రాక్ చేసి చరిత్రలో భద్రపరుస్తారు.',
    },
    featured: {
      title: 'తాజాగా అందుబాటులో ఉన్న ఆహారం',
      subtitle: 'NGO పికప్ కోసం సిద్ధంగా ఉన్న నమూనా ఆహార దానాలు.',
      viewAll: 'అన్ని దానాలు చూడండి',
      requestBtn: 'ఆహారం అభ్యర్థించండి',
      detailsBtn: 'వివరాలు చూడండి',
    },
    status: {
      Available: 'అందుబాటులో ఉంది',
      Requested: 'అభ్యర్థించబడింది',
      Accepted: 'ఆమోదించబడింది',
      Rejected: 'తిరస్కరించబడింది',
      'Pickup Scheduled': 'పికప్ షెడ్యూల్ అయింది',
      Completed: 'పూర్తయింది',
      'Expiry Warning': 'గడువు హెచ్చరిక',
      Expired: 'గడువు ముగిసింది',
      Pending: 'పెండింగ్',
      Assigned: 'కేటాయించబడింది',
      'En Route': 'దారిలో ఉన్నారు',
      'Picked Up': 'పికప్ పూర్తయింది',
      Delivered: 'అందించబడింది',
    },
    categories: {
      All: 'అన్ని వర్గాలు',
      Vegetarian: 'శాకాహారం',
      'Non-Vegetarian': 'మాంసాహారం',
      Snacks: 'స్నాక్స్ / బేకరీ',
      Fruits: 'పండ్లు',
    },
    forms: {
      foodName: 'ఆహారం పేరు',
      category: 'ఆహార వర్గం',
      description: 'ఆహార వివరణ',
      quantity: 'పరిమాణం',
      unit: 'ప్రమాణం',
      foodImage: 'ఆహార చిత్రం అప్‌లోడ్',
      qualityDetails: 'నాణ్యత మరియు పరిశుభ్రత వివరాలు',
      freshnessDetails: 'తాజాదనం మరియు నిల్వ స్థితి',
      preparedDate: 'తయారు చేసిన సమయం',
      expiryDate: 'గడువు తేదీ & సమయం',
      donorName: 'దాత / సంస్థ పేరు',
      contactNumber: 'సంప్రదింపు నంబర్',
      state: 'రాష్ట్రం',
      district: 'జిల్లా',
      city: 'నగరం / పట్టణం',
      pickupAddress: 'పూర్తి పికప్ చిరునామా',
      useGps: 'ప్రస్తుత GPS స్థానం ఉపయోగించండి',
      submitDonation: 'ఆహార దానం ప్రచురించండి',
      fullName: 'పూర్తి పేరు',
      email: 'ఇమెయిల్ చిరునామా',
      phone: 'ఫోన్ నంబర్',
      password: 'పాస్‌వర్డ్',
      confirmPassword: 'పాస్‌వర్డ్ నిర్ధారించండి',
      role: 'పాత్రను ఎంచుకోండి',
      address: 'పూర్తి చిరునామా',
      loginBtn: 'లాగిన్ చేయండి',
      registerBtn: 'ఖాతా సృష్టించండి',
      requestedQuantity: 'కోరిన పరిమాణం',
      reason: 'అభ్యర్థన కారణం',
      preferredPickup: 'పికప్ సమయం',
      submitRequest: 'అభ్యర్థన పంపండి',
    },
    dashboards: {
      donorTitle: 'దాత డ్యాష్‌బోర్డ్',
      ngoTitle: 'NGO / గ్రహీత డ్యాష్‌బోర్డ్',
      volunteerTitle: 'వాలంటీర్ డ్యాష్‌బోర్డ్',
      adminTitle: 'అడ్మిన్ డ్యాష్‌బోర్డ్',
      totalDonations: 'మొత్తం దానాలు',
      availableDonations: 'అందుబాటులో ఉన్నవి',
      pendingRequests: 'పెండింగ్ అభ్యర్థనలు',
      acceptedRequests: 'ఆమోదించినవి',
      completedDonations: 'పూర్తయిన దానాలు',
      expiringDonations: 'త్వరలో గడువు ముగిసేవి',
      availableFood: 'అందుబాటులో ఉన్న ఆహారం',
      requestedDonations: 'అభ్యర్థించిన దానాలు',
      receivedDonations: 'అందుకున్న దానాలు',
      assignedActivities: 'కేటాయించిన పనులు',
      pendingAssignments: 'పెండింగ్ పికప్‌లు',
      completedAssignments: 'పూర్తయిన డెలివరీలు',
      totalUsers: 'మొత్తం వినియోగదారులు',
      totalDonors: 'మొత్తం దాతలు',
      totalNgos: 'మొత్తం NGOలు',
      totalVolunteers: 'మొత్తం వాలంటీర్లు',
      accept: 'ఆమోదించు',
      reject: 'తిరస్కరించు',
      schedulePickup: 'పికప్ షెడ్యూల్',
      markCompleted: 'పూర్తయినట్లు గుర్తించు',
      downloadCsv: 'CSV నివేదిక డౌన్‌లోడ్',
      resetDemo: 'డెమో డేటా రీసెట్',
    },
    notifications: {
      title: 'నోటిఫికేషన్లు',
      empty: 'ప్రస్తుతం నోటిఫికేషన్లు లేవు.',
      markAllRead: 'అన్నీ చదివినట్లు గుర్తించు',
    },
    messages: {
      requiredField: 'దయచేసి అన్ని అవసరమైన వివరాలను సరిగ్గా నమోదు చేయండి.',
      invalidEmail: 'దయచేసి సరైన ఇమెయిల్ చిరునామాను నమోదు చేయండి.',
      invalidPhone: 'దయచేసి సరైన 10-అంకెల ఫోన్ నంబర్ నమోదు చేయండి.',
      passwordMismatch: 'పాస్‌వర్డ్‌లు సరిపోలలేదు.',
      passwordTooShort: 'పాస్‌వర్డ్ కనీసం 6 అక్షరాలు ఉండాలి.',
      donationCreated: 'ఆహార దానం విజయవంతంగా నమోదైంది.',
      requestSubmitted: 'దాతకు మీ అభ్యర్థన పంపబడింది.',
      requestAccepted: 'అభ్యర్థన ఆమోదించబడింది. NGOతో పికప్ సమన్వయం చేయండి.',
      requestRejected: 'అభ్యర్థన తిరస్కరించబడింది.',
      expiredBlocked: 'ఈ ఆహారం గడువు ముగిసింది లేదా అందుబాటులో లేదు.',
      insufficientQty: 'కోరిన పరిమాణం అందుబాటులో ఉన్న పరిమాణం కంటే ఎక్కువగా ఉంది.',
      loginSuccess: 'లాగిన్ విజయవంతమైంది.',
      invalidCredentials: 'ఇమెయిల్ లేదా పాస్‌వర్డ్ తప్పు. దిగువ డెమో ఖాతాను ప్రయత్నించండి.',
      demoResetSuccess: 'డెమో డేటా ప్రారంభ స్థితికి రీసెట్ చేయబడింది.',
      reviewSubmitted: 'మీ సమీక్ష నమోదైంది. ధన్యవాదాలు.',
      contactSent: 'మీ సందేశం అందింది. ధన్యవాదాలు.',
    },
    common: {
      searchPlaceholder: 'ఆహారం పేరు లేదా నగరం ద్వారా శోధించండి...',
      filterByLocation: 'ప్రాంతం వారీగా వడపోత',
      allLocations: 'అన్ని నగరాలు',
      expiresIn: 'గడువు',
      expiredLabel: 'గడువు ముగిసింది',
      darkMode: 'డార్క్ మోడ్',
      lightMode: 'లైట్ మోడ్',
      language: 'భాష',
      noResults: 'సరిపోయే ఆహార దానాలు లేవు.',
      viewMap: 'మ్యాప్ చూడండి',
      close: 'మూసివేయి',
      save: 'సేవ్ చేయండి',
      cancel: 'రద్దు చేయండి',
      remove: 'తొలగించు',
    },
  },
  hi: {
    brandName: 'FoodBridge',
    tagline: 'अतिरिक्त भोजन को जरूरतमंद लोगों तक पहुँचाने का सेतु',
    nav: {
      home: 'होम',
      availableFood: 'उपलब्ध भोजन',
      donateFood: 'भोजन दान करें',
      tracking: 'ट्रैकिंग',
      history: 'इतिहास',
      about: 'हमारे बारे में',
      contact: 'संपर्क करें',
      dashboard: 'डैशबोर्ड',
      login: 'लॉगिन',
      register: 'पंजीकरण',
      logout: 'लॉगआउट',
      requestFood: 'भोजन अनुरोध',
    },
    hero: {
      kicker: 'सामुदायिक भोजन बचाव नेटवर्क',
      title: 'भोजन साझा करें, आशा फैलाएँ।',
      subtitle:
        'FoodBridge दाताओं के अतिरिक्त ताज़ा भोजन, फल और बेकरी सामग्री को बर्बाद होने से पहले सत्यापित NGO और स्वयंसेवकों के माध्यम से जरूरतमंदों तक पहुँचाता है।',
      donateCta: 'अभी दान करें',
      browseCta: 'उपलब्ध भोजन देखें',
      demoNote: 'कॉलेज प्रोजेक्ट प्रदर्शन — लाइव सैंपल डेटा के साथ',
    },
    stats: {
      title: 'सामुदायिक प्रभाव आंकड़े',
      badge: 'नमूना प्रदर्शन डेटा',
      mealsDonated: 'कुल दान किए गए भोजन',
      foodSaved: 'कुल बचाया गया भोजन (किग्रा)',
      activeDonors: 'सक्रिय दाता',
      registeredNgos: 'पंजीकृत NGO',
      completedDonations: 'पूर्ण किए गए दान',
    },
    howItWorks: {
      title: 'FoodBridge कैसे काम करता है',
      subtitle: 'रसोई से जरूरतमंद की थाली तक चार सरल और पारदर्शी चरण।',
      step1Title: '01. अतिरिक्त भोजन सूचीबद्ध करें',
      step1Desc: 'दाता भोजन की श्रेणी, मात्रा, ताज़गी, समाप्ति समय और पिकअप पता दर्ज करते हैं।',
      step2Title: '02. NGO खोज और अनुरोध',
      step2Desc: 'NGO शहर और श्रेणी के अनुसार उपलब्ध भोजन देखकर आवश्यक मात्रा का अनुरोध करते हैं।',
      step3Title: '03. स्वीकृति और समन्वय',
      step3Desc: 'दाता इन-ऐप सूचना प्राप्त कर अनुरोध स्वीकार करते हैं और पिकअप समय तय करते हैं।',
      step4Title: '04. पूर्ण ट्रैकिंग',
      step4Desc: 'पिकअप से वितरण तक हर चरण को लाइव ट्रैक किया जाता है और इतिहास सहेजा जाता है।',
    },
    featured: {
      title: 'हाल ही में उपलब्ध भोजन',
      subtitle: 'NGO पिकअप समन्वय के लिए तैयार प्रदर्शन भोजन दान।',
      viewAll: 'सभी उपलब्ध भोजन देखें',
      requestBtn: 'भोजन अनुरोध करें',
      detailsBtn: 'विवरण देखें',
    },
    status: {
      Available: 'उपलब्ध',
      Requested: 'अनुरोधित',
      Accepted: 'स्वीकृत',
      Rejected: 'अस्वीकृत',
      'Pickup Scheduled': 'पिकअप निर्धारित',
      Completed: 'पूर्ण',
      'Expiry Warning': 'समाप्ति चेतावनी',
      Expired: 'समाप्त',
      Pending: 'लंबित',
      Assigned: 'सौंपा गया',
      'En Route': 'रास्ते में',
      'Picked Up': 'पिकअप पूर्ण',
      Delivered: 'वितरित',
    },
    categories: {
      All: 'सभी श्रेणियाँ',
      Vegetarian: 'शाकाहारी',
      'Non-Vegetarian': 'मांसाहारी',
      Snacks: 'स्नैक्स / बेकरी',
      Fruits: 'फल',
    },
    forms: {
      foodName: 'भोजन का नाम',
      category: 'भोजन श्रेणी',
      description: 'भोजन विवरण',
      quantity: 'मात्रा',
      unit: 'इकाई',
      foodImage: 'भोजन की तस्वीर अपलोड करें',
      qualityDetails: 'गुणवत्ता एवं स्वच्छता विवरण',
      freshnessDetails: 'ताज़गी और भंडारण स्थिति',
      preparedDate: 'तैयार करने का समय',
      expiryDate: 'समाप्ति तिथि व समय',
      donorName: 'दाता / संस्था का नाम',
      contactNumber: 'संपर्क नंबर',
      state: 'राज्य',
      district: 'जिला',
      city: 'शहर',
      pickupAddress: 'पूरा पिकअप पता',
      useGps: 'वर्तमान GPS स्थान उपयोग करें',
      submitDonation: 'भोजन दान प्रकाशित करें',
      fullName: 'पूरा नाम',
      email: 'ईमेल पता',
      phone: 'फ़ोन नंबर',
      password: 'पासवर्ड',
      confirmPassword: 'पासवर्ड की पुष्टि करें',
      role: 'भूमिका चुनें',
      address: 'पूरा पता',
      loginBtn: 'लॉगिन करें',
      registerBtn: 'खाता बनाएँ',
      requestedQuantity: 'अनुरोधित मात्रा',
      reason: 'भोजन मांगने का कारण',
      preferredPickup: 'पसंदीदा पिकअप समय',
      submitRequest: 'अनुरोध भेजें',
    },
    dashboards: {
      donorTitle: 'दाता डैशबोर्ड',
      ngoTitle: 'NGO / प्राप्तकर्ता डैशबोर्ड',
      volunteerTitle: 'स्वयंसेवक डैशबोर्ड',
      adminTitle: 'एडमिन नियंत्रण डैशबोर्ड',
      totalDonations: 'कुल दान',
      availableDonations: 'उपलब्ध दान',
      pendingRequests: 'लंबित अनुरोध',
      acceptedRequests: 'स्वीकृत अनुरोध',
      completedDonations: 'पूर्ण दान',
      expiringDonations: 'शीघ्र समाप्त होने वाले',
      availableFood: 'उपलब्ध भोजन सूची',
      requestedDonations: 'अनुरोधित दान',
      receivedDonations: 'प्राप्त दान',
      assignedActivities: 'सौंपे गए कार्य',
      pendingAssignments: 'लंबित पिकअप',
      completedAssignments: 'पूर्ण वितरण',
      totalUsers: 'कुल उपयोगकर्ता',
      totalDonors: 'कुल दाता',
      totalNgos: 'कुल NGO',
      totalVolunteers: 'कुल स्वयंसेवक',
      accept: 'स्वीकार करें',
      reject: 'अस्वीकार करें',
      schedulePickup: 'पिकअप तय करें',
      markCompleted: 'पूर्ण चिह्नित करें',
      downloadCsv: 'CSV रिपोर्ट डाउनलोड',
      resetDemo: 'डेमो डेटा रीसेट',
    },
    notifications: {
      title: 'सूचनाएँ',
      empty: 'अभी कोई नई सूचना नहीं है।',
      markAllRead: 'सभी को पढ़ा हुआ चिह्नित करें',
    },
    messages: {
      requiredField: 'कृपया सभी आवश्यक फ़ील्ड सही ढंग से भरें।',
      invalidEmail: 'कृपया एक मान्य ईमेल पता दर्ज करें।',
      invalidPhone: 'कृपया 10 अंकों का मान्य फ़ोन नंबर दर्ज करें।',
      passwordMismatch: 'पासवर्ड मेल नहीं खाते।',
      passwordTooShort: 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।',
      donationCreated: 'भोजन दान प्रकाशित हो गया और उपलब्ध भोजन पृष्ठ पर दिख रहा है।',
      requestSubmitted: 'दाता को आपका भोजन अनुरोध भेज दिया गया है।',
      requestAccepted: 'अनुरोध स्वीकृत। NGO के साथ पिकअप समय समन्वय करें।',
      requestRejected: 'अनुरोध अस्वीकृत कर दिया गया है।',
      expiredBlocked: 'यह भोजन समाप्त हो चुका है या अनुरोध के लिए उपलब्ध नहीं है।',
      insufficientQty: 'अनुरोधित मात्रा उपलब्ध मात्रा से अधिक है।',
      loginSuccess: 'सफलतापूर्वक लॉगिन हो गया।',
      invalidCredentials: 'गलत ईमेल या पासवर्ड। नीचे दिए गए डेमो खाते आज़माएँ।',
      demoResetSuccess: 'सभी प्रदर्शन डेटा प्रारंभिक स्थिति में रीसेट कर दिए गए हैं।',
      reviewSubmitted: 'आपकी रेटिंग और समीक्षा सहेज ली गई है। धन्यवाद।',
      contactSent: 'संदेश प्राप्त हुआ। संपर्क करने के लिए धन्यवाद।',
    },
    common: {
      searchPlaceholder: 'भोजन का नाम या शहर खोजें...',
      filterByLocation: 'स्थान के अनुसार फ़िल्टर',
      allLocations: 'सभी शहर',
      expiresIn: 'समाप्ति',
      expiredLabel: 'समाप्त',
      darkMode: 'डार्क मोड',
      lightMode: 'लाइट मोड',
      language: 'भाषा',
      noResults: 'कोई मेल खाने वाला भोजन दान नहीं मिला।',
      viewMap: 'मानचित्र देखें',
      close: 'बंद करें',
      save: 'सहेजें',
      cancel: 'रद्द करें',
      remove: 'हटाएँ',
    },
  },
};
