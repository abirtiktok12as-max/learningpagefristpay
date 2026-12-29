export type Language = 'en' | 'bn';

export const APK_DOWNLOAD_URL =
  'https://drive.usercontent.google.com/download?id=16PB7Cohe2HhyBgvmNKyLVUbNeCtrAFtG&export=download&confirm=t';

export interface CommissionTier {
  id: 'A' | 'B' | 'C';
  label: string;
  rate: number;
  rateText: string;
  tag: string;
  theme: 'blue' | 'teal' | 'green';
  description: string;
}

export interface ContentBundle {
  brandFirst: string;
  brandPay: string;
  tagline: string;
  langToggleLabel: string;
  joinUs: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroSubtitle: string;
  trustItems: {
    id: 'join' | 'payout' | 'secure';
    label: string;
  }[];
  downloadTitle: string;
  downloadMeta: string;
  threeWaysRibbon: string;
  waysToEarn: {
    id: 'tasks' | 'payout' | 'referral';
    title: string;
    subtitle: string;
  }[];
  whyChooseRibbon: string;
  whyChooseItems: {
    id: 'protection' | 'fast' | 'orders';
    title: string;
    description: string;
  }[];
  teamCommissionRibbon: string;
  teamCommissions: CommissionTier[];
  rechargeRebateRibbon: string;
  rechargeRebates: CommissionTier[];
  ctaTitleLine1: string;
  ctaTitleLine2: string;
  ctaSubtitle: string;
  ctaButton: string;
  support: {
    title: string;
    subtitle: string;
    contactLabel: string;
    handle: string;
    copied: string;
    faqs: { q: string; a: string }[];
  };
  downloadModal: {
    title: string;
    subtitle: string;
    version: string;
    fileSize: string;
    requirement: string;
    stepsTitle: string;
    steps: string[];
    startBtn: string;
    downloadedBtn: string;
    note: string;
    toastStarted: string;
  };
  joinModal: {
    title: string;
    subtitle: string;
    phoneLabel: string;
    phonePlaceholder: string;
    inviteLabel: string;
    invitePlaceholder: string;
    submitBtn: string;
    validationError: string;
    successTitle: string;
    successBody: string;
    doneBtn: string;
  };
  calcModal: {
    teamTitle: string;
    rebateTitle: string;
    volumeLabel: string;
    estimatedLabel: string;
    currencySymbol: string;
    rateLabel: string;
    note: string;
    closeBtn: string;
  };
  close: string;
}

export const CONTENT: Record<Language, ContentBundle> = {
  en: {
    brandFirst: 'First',
    brandPay: 'Pay',
    tagline: 'Learn • Earn • Grow',
    langToggleLabel: 'বাংলা',
    joinUs: 'Join Us',
    heroTitleLine1: 'Easy work,',
    heroTitleLine2: 'real income daily',
    heroSubtitle: 'Earn from every buy and sell order. Withdraw whenever you want.',
    trustItems: [
      { id: 'join', label: 'Free to join' },
      { id: 'payout', label: 'Fast payout' },
      { id: 'secure', label: 'Secure platform' },
    ],
    downloadTitle: 'Download App',
    downloadMeta: 'FREE • ANDROID APK',
    threeWaysRibbon: 'Three ways to earn',
    waysToEarn: [
      { id: 'tasks', title: 'Easy Tasks', subtitle: 'Get paid daily' },
      { id: 'payout', title: 'Fast Payout', subtitle: 'Minutes, not days' },
      { id: 'referral', title: 'Referral', subtitle: 'Lifetime share' },
    ],
    whyChooseRibbon: 'Why choose us',
    whyChooseItems: [
      {
        id: 'protection',
        title: 'Trusted protection',
        description: 'Backed by licensed industry partners in a secure, audited environment.',
      },
      {
        id: 'fast',
        title: 'Fast experience',
        description: 'Smooth flow from order to payout. No manual review queues.',
      },
      {
        id: 'orders',
        title: 'Plenty of orders',
        description: 'Diverse task pool for both part-time and full-time earners.',
      },
    ],
    teamCommissionRibbon: 'Team commission',
    teamCommissions: [
      {
        id: 'A',
        label: 'Level A',
        rate: 4,
        rateText: '4%',
        tag: 'Profit share',
        theme: 'blue',
        description: 'Earn 4% profit share from every completed order by your direct Level A invites.',
      },
      {
        id: 'B',
        label: 'Level B',
        rate: 3,
        rateText: '3%',
        tag: 'Profit share',
        theme: 'teal',
        description: 'Earn 3% profit share from orders completed by members invited by your Level A team.',
      },
      {
        id: 'C',
        label: 'Level C',
        rate: 2,
        rateText: '2%',
        tag: 'Profit share',
        theme: 'green',
        description: 'Earn 2% profit share across your third-tier Level C network continuously.',
      },
    ],
    rechargeRebateRibbon: 'Recharge rebate',
    rechargeRebates: [
      {
        id: 'A',
        label: 'Level A',
        rate: 4,
        rateText: '4%',
        tag: 'Rebate',
        theme: 'blue',
        description: 'Receive an instant 4% rebate whenever your Level A members recharge.',
      },
      {
        id: 'B',
        label: 'Level B',
        rate: 3,
        rateText: '3%',
        tag: 'Rebate',
        theme: 'teal',
        description: 'Receive a 3% recharge rebate from Level B team top-ups automatically.',
      },
      {
        id: 'C',
        label: 'Level C',
        rate: 2,
        rateText: '2%',
        tag: 'Rebate',
        theme: 'green',
        description: 'Receive a 2% recharge rebate from Level C team activity with no cap.',
      },
    ],
    ctaTitleLine1: 'Join us and start earning',
    ctaTitleLine2: 'safer, faster, more reliable',
    ctaSubtitle: 'No fees to join · Withdraw from day one',
    ctaButton: 'Download Now',
    support: {
      title: 'First Pay Help Center',
      subtitle: 'Quick answers & official support channel',
      contactLabel: 'Official Support Handle',
      handle: '@FirstPaySupport',
      copied: 'Copied',
      faqs: [
        {
          q: 'How do I start earning on First Pay?',
          a: 'Download the Android app, register for free, and complete available buy and sell orders to earn daily.',
        },
        {
          q: 'How fast are withdrawals processed?',
          a: 'Withdrawals are processed smoothly within minutes with no manual review queues.',
        },
        {
          q: 'How do Level A, B, and C commissions work?',
          a: 'You receive 4% from Level A, 3% from Level B, and 2% from Level C across both team order profits and recharge rebates.',
        },
        {
          q: 'Is there any fee to join?',
          a: 'No. Joining First Pay is completely free and you can withdraw from day one.',
        },
      ],
    },
    downloadModal: {
      title: 'Download First Pay APK',
      subtitle: 'Official Android installer package',
      version: 'Android App',
      fileSize: '11.5 MB',
      requirement: 'Android 7.0+',
      stepsTitle: 'Quick install guide',
      steps: [
        'Your APK download will start automatically when you tap Start Download.',
        'Allow "Install unknown apps" in your browser settings if prompted.',
        'Open First Pay and sign in or create your free account.',
      ],
      startBtn: 'Start Download',
      downloadedBtn: 'Download Started',
      note: 'Hosted directly on Google Drive (11.5 MB Android APK).',
      toastStarted: 'Download started — First Pay APK (11.5 MB)',
    },
    joinModal: {
      title: 'Join First Pay',
      subtitle: 'Free account · Start earning today',
      phoneLabel: 'Phone number',
      phonePlaceholder: '+880 1XXX-XXXXXX',
      inviteLabel: 'Referral code (optional)',
      invitePlaceholder: 'Enter invite code',
      submitBtn: 'Create Free Account',
      validationError: 'Please enter a valid phone number (at least 8 digits).',
      successTitle: 'Registration submitted',
      successBody: 'Your free First Pay account request is ready. Download the Android app to start completing orders.',
      doneBtn: 'Download App',
    },
    calcModal: {
      teamTitle: 'Team commission preview',
      rebateTitle: 'Recharge rebate preview',
      volumeLabel: 'Daily team order / recharge amount',
      estimatedLabel: 'Your estimated reward',
      currencySymbol: '৳',
      rateLabel: 'Applied rate',
      note: 'Calculated directly from your selected tier percentage.',
      closeBtn: 'Done',
    },
    close: 'Close',
  },
  bn: {
    brandFirst: 'First',
    brandPay: 'Pay',
    tagline: 'শিখুন • আয় করুন • এগিয়ে যান',
    langToggleLabel: 'English',
    joinUs: 'যোগ দিন',
    heroTitleLine1: 'সহজ কাজ,',
    heroTitleLine2: 'প্রতিদিন নিশ্চিত আয়',
    heroSubtitle: 'প্রতিটি বাই ও সেল অর্ডার থেকে আয় করুন। যখন খুশি উত্তোলন করুন।',
    trustItems: [
      { id: 'join', label: 'ফ্রি রেজিস্ট্রেশন' },
      { id: 'payout', label: 'দ্রুত পেমেন্ট' },
      { id: 'secure', label: 'নিরাপদ প্ল্যাটফর্ম' },
    ],
    downloadTitle: 'অ্যাপ ডাউনলোড করুন',
    downloadMeta: 'ফ্রি • অ্যান্ড্রয়েড APK',
    threeWaysRibbon: 'আয়ের তিনটি উপায়',
    waysToEarn: [
      { id: 'tasks', title: 'সহজ কাজ', subtitle: 'প্রতিদিন আয় করুন' },
      { id: 'payout', title: 'দ্রুত পেমেন্ট', subtitle: 'দিন নয়, মিনিটেই' },
      { id: 'referral', title: 'রেফারেল', subtitle: 'আজীবন শেয়ার' },
    ],
    whyChooseRibbon: 'কেন আমাদের বেছে নেবেন',
    whyChooseItems: [
      {
        id: 'protection',
        title: 'বিশ্বস্ত সুরক্ষা',
        description: 'নিরাপদ ও অডিটকৃত পরিবেশে লাইসেন্সপ্রাপ্ত ইন্ডাস্ট্রি পার্টনারদের দ্বারা সমর্থিত।',
      },
      {
        id: 'fast',
        title: 'দ্রুত অভিজ্ঞতা',
        description: 'অর্ডার থেকে পেমেন্ট পর্যন্ত মসৃণ প্রক্রিয়া। কোনো ম্যানুয়াল রিভিউয়ের ঝামেলা নেই।',
      },
      {
        id: 'orders',
        title: 'পর্যাপ্ত অর্ডার',
        description: 'পার্ট-টাইম ও ফুল-টাইম উভয় আয়ের জন্য বৈচিত্র্যময় টাস্ক পুল।',
      },
    ],
    teamCommissionRibbon: 'টিম কমিশন',
    teamCommissions: [
      {
        id: 'A',
        label: 'লেভেল A',
        rate: 4,
        rateText: '4%',
        tag: 'প্রফিট শেয়ার',
        theme: 'blue',
        description: 'আপনার সরাসরি লেভেল A সদস্যদের প্রতিটি সম্পন্ন অর্ডার থেকে ৪% প্রফিট শেয়ার পান।',
      },
      {
        id: 'B',
        label: 'লেভেল B',
        rate: 3,
        rateText: '3%',
        tag: 'প্রফিট শেয়ার',
        theme: 'teal',
        description: 'লেভেল A দলের মাধ্যমে যুক্ত হওয়া লেভেল B সদস্যদের অর্ডার থেকে ৩% প্রফিট শেয়ার পান।',
      },
      {
        id: 'C',
        label: 'লেভেল C',
        rate: 2,
        rateText: '2%',
        tag: 'প্রফিট শেয়ার',
        theme: 'green',
        description: 'আপনার তৃতীয় স্তরের লেভেল C নেটওয়ার্ক থেকে নিয়মিত ২% প্রফিট শেয়ার পান।',
      },
    ],
    rechargeRebateRibbon: 'রিচার্জ রিবেট',
    rechargeRebates: [
      {
        id: 'A',
        label: 'লেভেল A',
        rate: 4,
        rateText: '4%',
        tag: 'রিবেট',
        theme: 'blue',
        description: 'লেভেল A সদস্যরা রিচার্জ করলেই সাথে সাথে ৪% রিবেট পান।',
      },
      {
        id: 'B',
        label: 'লেভেল B',
        rate: 3,
        rateText: '3%',
        tag: 'রিবেট',
        theme: 'teal',
        description: 'লেভেল B দলের প্রতিটি টপ-আপে স্বয়ংক্রিয়ভাবে ৩% রিবেট পান।',
      },
      {
        id: 'C',
        label: 'লেভেল C',
        rate: 2,
        rateText: '2%',
        tag: 'রিবেট',
        theme: 'green',
        description: 'লেভেল C দলের রিচার্জ কার্যক্রম থেকে সীমাহীন ২% রিবেট পান।',
      },
    ],
    ctaTitleLine1: 'আমাদের সাথে যুক্ত হয়ে আয় করুন',
    ctaTitleLine2: 'আরও নিরাপদ, দ্রুত ও নির্ভরযোগ্যভাবে',
    ctaSubtitle: 'যোগ দিতে কোনো ফি নেই · প্রথম দিন থেকেই উত্তোলন',
    ctaButton: 'এখনই ডাউনলোড করুন',
    support: {
      title: 'First Pay সহায়তা কেন্দ্র',
      subtitle: 'দ্রুত উত্তর ও অফিসিয়াল সাপোর্ট চ্যানেল',
      contactLabel: 'অফিসিয়াল সাপোর্ট হ্যান্ডেল',
      handle: '@FirstPaySupport',
      copied: 'কপি হয়েছে',
      faqs: [
        {
          q: 'First Pay-তে কীভাবে আয় শুরু করব?',
          a: 'অ্যান্ড্রয়েড অ্যাপ ডাউনলোড করুন, বিনামূল্যে রেজিস্ট্রেশন করুন এবং বাই ও সেল অর্ডার সম্পন্ন করে প্রতিদিন আয় করুন।',
        },
        {
          q: 'টাকা উত্তোলন করতে কত সময় লাগে?',
          a: 'কোনো ম্যানুয়াল রিভিউ কিউ ছাড়াই কয়েক মিনিটের মধ্যে পেমেন্ট প্রসেস হয়।',
        },
        {
          q: 'লেভেল A, B এবং C কমিশন কীভাবে কাজ করে?',
          a: 'টিম কমিশন ও রিচার্জ রিবেট উভয় ক্ষেত্রেই লেভেল A থেকে ৪%, লেভেল B থেকে ৩% এবং লেভেল C থেকে ২% পাবেন।',
        },
        {
          q: 'যোগ দিতে কি কোনো ফি লাগে?',
          a: 'না, First Pay-তে যোগদান সম্পূর্ণ ফ্রি এবং প্রথম দিন থেকেই উত্তোলন করা যায়।',
        },
      ],
    },
    downloadModal: {
      title: 'First Pay APK ডাউনলোড করুন',
      subtitle: 'অফিসিয়াল অ্যান্ড্রয়েড ইনস্টলার প্যাকেজ',
      version: 'অ্যান্ড্রয়েড অ্যাপ',
      fileSize: '11.5 MB',
      requirement: 'Android 7.0+',
      stepsTitle: 'সহজ ইনস্টলেশন গাইড',
      steps: [
        'নিচের ডাউনলোড বাটনে ট্যাপ করলেই আপনার APK ডাউনলোড শুরু হবে।',
        'প্রয়োজনে ব্রাউজার সেটিংস থেকে "Install unknown apps" চালু করুন।',
        'First Pay ওপেন করে আপনার ফ্রি অ্যাকাউন্টে লগইন বা সাইন আপ করুন।',
      ],
      startBtn: 'ডাউনলোড শুরু করুন',
      downloadedBtn: 'ডাউনলোড শুরু হয়েছে',
      note: 'গুগল ড্রাইভ থেকে সরাসরি ডাউনলোড (11.5 MB অ্যান্ড্রয়েড APK)।',
      toastStarted: 'ডাউনলোড শুরু হয়েছে — First Pay APK (11.5 MB)',
    },
    joinModal: {
      title: 'First Pay-তে যোগ দিন',
      subtitle: 'ফ্রি অ্যাকাউন্ট · আজই আয় শুরু করুন',
      phoneLabel: 'ফোন নম্বর',
      phonePlaceholder: '+880 1XXX-XXXXXX',
      inviteLabel: 'রেফারেল কোড (ঐচ্ছিক)',
      invitePlaceholder: 'ইনভাইট কোড লিখুন',
      submitBtn: 'ফ্রি অ্যাকাউন্ট তৈরি করুন',
      validationError: 'অনুগ্রহ করে একটি সঠিক ফোন নম্বর লিখুন (কমপক্ষে ৮ সংখ্যা)।',
      successTitle: 'রেজিস্ট্রেশন জমা হয়েছে',
      successBody: 'আপনার ফ্রি First Pay অ্যাকাউন্টের অনুরোধ প্রস্তুত। কাজ শুরু করতে অ্যান্ড্রয়েড অ্যাপটি ডাউনলোড করুন।',
      doneBtn: 'অ্যাপ ডাউনলোড করুন',
    },
    calcModal: {
      teamTitle: 'টিম কমিশন হিসাব',
      rebateTitle: 'রিচার্জ রিবেট হিসাব',
      volumeLabel: 'দৈনিক টিম অর্ডার / রিচার্জ পরিমাণ',
      estimatedLabel: 'আপনার আনুমানিক আয়',
      currencySymbol: '৳',
      rateLabel: 'প্রযোজ্য হার',
      note: 'নির্বাচিত লেভেলের শতাংশ অনুযায়ী সরাসরি হিসাব করা হয়েছে।',
      closeBtn: 'সম্পন্ন',
    },
    close: 'বন্ধ করুন',
  },
};
