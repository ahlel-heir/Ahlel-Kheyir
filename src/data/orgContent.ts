import { siteImages } from "@/data/siteImages";

// swiftCode stays an optional field so the type matches the template; no SWIFT codes provided yet.
type BankAccount = { id: string; bankName: string; accountName: string; accountNumber: string; swiftCode?: string };

export const orgContent = {
  /** Branding shown across the admin console (OCMS) and its login screen. */
  admin: {
    productName: "Ahlel Kheyir OCMS",
    demoAdminDisplayName: "Ahlel Kheyir Administrator",
    financeEmail: "dammallashermiyas701@gmail.com",
    supportEmail: "dammallashermiyas701@gmail.com",
  },
  /** Fallback SEO metadata used by routes that don't define their own. */
  seo: {
    siteName: "Ahlel Kheyir",
    defaultTitle: "Ahlel Kheyir — Food, Housing, Clean Water & Education in Jimma Zone",
    defaultDescription:
      "Ahlel Kheyir is a youth-led charity in Yebu, Manna Woreda, Jimma Zone, supporting orphans, vulnerable families and students with food relief, housing, clean water and education.",
  },
  navbar: {
    logoUrl: siteImages.logo,
    orgName: "Ahlel Kheyir",
    tagline: "Yebu Youth Association · የየቡ ወጣቶች ማህበር",
    emergencyPhone: "+251 96 065 1019",
    email: "dammallashermiyas701@gmail.com",
    donateLabel: "Donate Now",
    navigationLinks: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Programs", href: "/programs" },
      { label: "Impact", href: "/impact" },
      { label: "Gallery", href: "/gallery" },
      { label: "Events", href: "/events" },
      { label: "Contact", href: "/contact" },
    ],
    primaryBankAccount: {
      id: "cbe",
      bankName: "Commercial Bank of Ethiopia",
      accountName: "Ahlel Kheyir",
      accountNumber: "1000721133617",
      // TODO: SWIFT code not provided yet
    } as BankAccount,
    primaryAction: { label: "Donate Now", modal: "donation" },
    secondaryAction: { label: "Volunteer", modal: "volunteer" },
  },
  hero: {
    eyebrow: "Youth-led charity · Yebu, Manna Woreda, Jimma Zone",
    headline: "Turning compassion into lasting charity",
    subHeadline:
      "Ahlel Kheyir is a youth-led charity in Yebu, Manna Woreda, supporting orphans, vulnerable families and students with food, housing, clean water and education.",
    primaryCtaLabel: "Donate Now",
    secondaryCtaLabel: "Watch Our Story",
    trustBadges: [
      "Registered with the Majlis (Islamic Affairs), Jimma",
      "Over 2,000 people assisted",
      "5 homes renovated",
    ],
    badges: [
      { label: "People assisted", value: "2,000+" },
      { label: "Homes renovated", value: "5" },
      { label: "Founded", value: "2025" },
    ],
    backgroundMedia: [
      { id: "hero-1", mediaUri: siteImages.communityEvent, caption: "Community leaders celebrating progress in Yebu" },
      { id: "hero-2", mediaUri: siteImages.heroPhoto20, caption: "Volunteers reaching families through local outreach" },
      { id: "hero-3", mediaUri: siteImages.heroPhoto41, caption: "Essential supplies delivered to the community" },
    ],
    videoUri: "https://www.youtube.com/embed/XM9l1C5uNes",
    activeCampaign: {
      title: "Jumu'ah Friday Food Support",
      targetAmount: 0, // TODO: campaign target (ETB) not provided
      raisedAmount: 0, // TODO: amount raised so far not provided
      donorCount: 0, // TODO: donor count not provided
      currencySymbol: "ETB",
      deadline: "", // TODO: ongoing campaign, no deadline provided (YYYY-MM-DD if one exists)
    },
  },
  programs: {
    sectionTitle: "What we do",
    sectionSubtitle:
      "Four areas of service across Yebu and Manna Woreda, delivered by local youth coordinators and volunteers.",
    programs: [
      {
        id: "p1",
        title: "Food, Clothing & Holiday Relief",
        categoryTag: "Food",
        shortDescription:
          "Friday (Jumu'ah) food drives, holiday meals and clothing for orphans, children, elders and families in need.",
        fullDescription:
          "Ahlel Kheyir assists over 2,000 vulnerable people through regular Friday (Jumu'ah) food drives and major Islamic holiday programs, including Ramadan Iftar meals, Mawlid, and Eid al-Adha (Arefa) sacrificial meat (Udhiyah) distributions. It also visits elderly people door to door with food, assists needy people off the streets, and has provided clothing to more than 350 children.",
        highlights: ["Friday (Jumu'ah) food drives", "Ramadan Iftar and Eid al-Adha meals", "Clothing for 350+ children"],
        targetGroup: "Orphans, children, elderly residents and impoverished families",
        location: "Yebu, Manna Woreda",
        imageUri: siteImages.distribution,
        metricsAchieved: "2,000+ people assisted",
      },
      {
        id: "p2",
        title: "Housing Renovation",
        categoryTag: "Housing",
        shortDescription:
          "Renovating dilapidated homes so vulnerable families have safe, dignified shelter.",
        fullDescription:
          "Ahlel Kheyir has completely renovated five dilapidated homes, giving vulnerable families safe and dignified shelter.",
        // TODO: a second source says "2 houses constructed" — confirm whether that is in addition to the 5 renovations before adding it
        highlights: ["5 homes completely renovated", "Safe, dignified shelter", "Support for vulnerable families"],
        targetGroup: "Impoverished families",
        location: "Yebu, Manna Woreda",
        imageUri: siteImages.familySupport,
        metricsAchieved: "5 homes renovated",
      },
      {
        id: "p3",
        title: "Clean Water & Mosque Facilities",
        categoryTag: "Water",
        shortDescription:
          "Drilling clean water wells and upgrading ablution facilities at local mosques.",
        fullDescription:
          "Ahlel Kheyir has dug water wells at three mosques to serve worshippers and surrounding neighborhoods facing water scarcity, builds or upgrades ablution (wudu) facilities, and supplies copies of the Holy Qur'an to mosques that do not have enough.",
        highlights: ["Water wells at 3 mosques", "Ablution (wudu) facilities", "Qur'an copies for mosques"],
        targetGroup: "Mosque communities and surrounding neighborhoods",
        location: "Manna Woreda, Jimma Zone",
        imageUri: siteImages.communityEvent,
        metricsAchieved: "Water wells at 3 mosques",
      },
      {
        id: "p4",
        title: "Education & Student Support",
        categoryTag: "Education",
        shortDescription:
          "Welfare support for religious students (deresas) and community education programs.",
        fullDescription:
          "Ahlel Kheyir provides material, food and welfare assistance to traditional religious students (deresas) studying at local mosques, and supports community educational conferences and programs that improve educational quality and student success. It has also given full educational materials and uniforms to 250 students in Bilida/Manna Woreda.",
        highlights: ["Support for deresas", "Materials and uniforms for 250 students", "Community education conferences"],
        targetGroup: "Religious students (deresas) and local school students",
        location: "Manna Woreda, Jimma Zone",
        imageUri: siteImages.schoolMaterials,
        metricsAchieved: "250 students given materials and uniforms",
      },
    ],
  },
  impact: {
    sectionTitle: "Our impact in numbers",
    sectionSubtitle:
      "Figures reported by Ahlel Kheyir. More detailed counts are being collected.",
    stats: [
      // TODO: add total meals, deresas assisted and any further counts once provided (homes renovated: 5, shown in the hero and programs)
      { id: "i1", metricNumber: "2,000", metricValue: 2000, label: "People assisted", suffix: "+", description: "Through Friday (Jumu'ah) and holiday programs" },
      { id: "i2", metricNumber: "350", metricValue: 350, label: "Children clothed", suffix: "+", description: "Clothing provided to more than 350 children" },
      { id: "i3", metricNumber: "250", metricValue: 250, label: "Students supported", description: "Full educational materials and uniforms, Bilida/Manna Woreda" },
      { id: "i4", metricNumber: "3", metricValue: 3, label: "Mosques with water wells", description: "Clean water for worshippers and neighbors" },
    ],
    // TODO: no monthly data provided
    trend: [] as { period: string; beneficiaries: number; meals: number }[],
    // TODO: get consent before launch from the elder, the mother, and (for the child) a parent or guardian; all are unnamed and the quotes are theirs. Never add names or details of minors. Confirm the Arabic wording with the charity (the quote field holds Arabic first, then English, with the Arabic wrapped in RTL isolate marks).
    stories: [
      {
        id: "s1",
        beneficiaryName: "An elder supported in our first Ramadan",
        quote:
          "⁧إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلَاثَةٍ: إِلَّا مِنْ صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ⁩ When a person dies, his deeds come to an end except for three things: ongoing charity (sadaqah jariyah), beneficial knowledge, or a righteous child who supplicates for him.",
        story:
          "In the first Ramadan after Ahlel Kheyir was established, the youth of Yebu began by supporting many families with food items and money. In the team's own words: “መልካምነት በእጃችን ላይ ነው” (“Goodness is in our hands”). One of the elders they supported quoted the Prophetic saying recorded in Sahih Muslim about the deeds that continue after death. That is the idea behind Ahlel Kheyir: turning remembrance into ongoing charity (Sadaqah Jariyah).",
        imageUri: siteImages.elderSupport,
        metricNumber: "2025",
        metricLabel: "First Ramadan: food and money support",
      },
      {
        id: "s2",
        beneficiaryName: "A mother supported in our Ramadan program",
        quote: "የሰጣችሁን ደግነት አላህ በበረከት ይመልስላችሁ። — May Allah repay the kindness you have shown with blessings.",
        story:
          "As a mother, my greatest wish is to see my children happy and never go to bed hungry. Your support this Ramadan has brought peace to my heart and smiles to their faces. May Allah bless you for remembering families like ours. We will never forget your kindness.",
        imageUri: siteImages.foodSupport,
        metricNumber: "Ramadan",
        metricLabel: "Food support for her family",
      },
      {
        id: "s3",
        beneficiaryName: "A child supported with school materials and clothes",
        quote: "ደስታንና ተስፋን ሰጥታችሁኛል። አላህ ከፈቀደ አንድ ቀን እኔም እናንተ እኔን እደረዳችሁኝ ሌሎች ልጆችን መርዳት እመኛለሁ። — You have given me happiness and hope. God willing, one day I too wish to help other children as you have helped me.",
        story:
          "Your kindness has made me so happy and given me hope for a brighter future. With the school materials and beautiful clothes you have given me, I feel more confident going to school and celebrating the holiday. You have shown me that there are people who care about children like me. One day, when I grow up, I hope to help other children in need, just as you have helped me. May Allah bless you all.",
        imageUri: siteImages.studentSupport,
        metricNumber: "School",
        metricLabel: "Materials and clothes for the holiday",
      },
    ] as {
      id: string;
      beneficiaryName: string;
      quote: string;
      story: string;
      imageUri: string;
      metricNumber: string;
      metricLabel: string;
    }[],
  },
  gallery: {
    sectionTitle: "From the field",
    sectionSubtitle: "Moments from our food drives, home renovations and mosque projects.",
    items: [] as {
      id: string;
      title: string;
      categoryTag: string;
      mediaUri: string;
      isVideo: boolean;
      thumbnailUri?: string;
    }[],
  },
  events: {
    sectionTitle: "Events & news",
    sectionSubtitle: "Join a drive, a fundraiser, or a volunteer day.",
    homepageBadge: "Featured events",
    homepageSectionTitle: "Featured moments worth a look",
    // TODO: no dated events provided yet (Mark finished events with isPast: true)
    events: [] as {
      id: string;
      title: string;
      date: string;
      timeLocation: string;
      description: string;
      organizerTag: string;
      imageUri: string;
      rsvpHref?: string;
      isPast?: boolean;
    }[],
  },
  footer: {
    orgName: "Ahlel Kheyir",
    registrationNumber: "Registered with the Majlis (Islamic Affairs) administration, Jimma", // no ACSO registration; add the permit number here if one exists
    missionStatement:
      "Turning community compassion into lasting, ongoing charity (Sadaqah Jariyah) for orphans, vulnerable families and students in Jimma Zone.",
    address: "Yebu (የቡ), Manna Woreda, Jimma Zone, Oromia, Ethiopia",
    phone: "+251 96 065 1019",
    phones: ["+251 96 065 1019", "+251 94 888 6249", "+251 95 505 5546"],
    email: "dammallashermiyas701@gmail.com",
    bankAccounts: [
      { id: "cbe", bankName: "Commercial Bank of Ethiopia", accountName: "Ahlel Kheyir", accountNumber: "1000721133617" },
      { id: "awash", bankName: "Awash Bank", accountName: "Ahlel Kheyir", accountNumber: "014250903857100" }, // TODO: 15 digits, other accounts have 13 — double-check
      { id: "oromia", bankName: "Cooperative Bank of Oromia", accountName: "Ahlel Kheyir", accountNumber: "1046800295371" },
      { id: "siinqee", bankName: "Siinqee Bank", accountName: "Ahlel Kheyir", accountNumber: "1096411170219" },
      // TODO: Telebirr and SWIFT codes not provided yet
    ] as BankAccount[],
    quickLinks: [
      { label: "Our mission", href: "/about" },
      { label: "Programs", href: "/programs" },
      { label: "Impact", href: "/impact" },
      { label: "Gallery", href: "/gallery" },
      { label: "Events", href: "/events" },
      { label: "Contact", href: "/contact" },
    ],
    legalLinks: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Safeguarding", href: "/safeguarding" },
    ],
    socialLinks: {
      facebook: "https://www.facebook.com/ahlel.kheyir",
      instagram: "https://www.instagram.com/ahlel_kheyir",
      telegram: "https://t.me/ahlel_kheyir",
      linkedin: "#", // placeholder: no LinkedIn page
      youtube: "https://www.youtube.com/@ahlel_kheyir",
    },
  },
  about: {
    sectionTitle: "Our story",
    // TODO: add the late sister's name only if her family consents (sources spell it "Fetiya Mohammed" and "Fetiha Mohammed Abagide" — confirm spelling); leave out the cause of her death
    foundingNarrative:
      "Ahlel Kheyir was founded on 15 March 2025 by a group of charity-minded youth in Yebu, Manna Woreda, Jimma Zone. It began when friends of a late sister, remembered for her kindness and her charity, created a Telegram group to remember her and pray for her. That remembrance became a one-year memorial initiative and then a community association serving anyone in need within its reach, guided by the Islamic principle of Sadaqah Jariyah (ongoing charity). The association is registered with the Majlis (Islamic Affairs) administration in Jimma. Our emblem shows three figures standing together with raised arms beneath a row of stars, a picture of the togetherness of the youth in working for what is good.",
    imageUri: siteImages.communityEvent,
    charterVerified: false, // no permit document or number seen yet; set to true only if the badge just says "registered"
    registrationNumber: "", // TODO: Majlis permit number, if there is one (no ACSO number exists)
    timeline: [
      { id: "t1", year: "2025", title: "Ahlel Kheyir founded", description: "Founded on 15 March 2025 by local youth in Yebu as a one-year memorial initiative." },
      { id: "t2", year: "2025", title: "First community activities", description: "Began by distributing Qur'an copies to under-resourced mosques and providing Ramadan Iftar meals." },
      { id: "t3", year: "2025", title: "First Ramadan of support", description: "In its first Ramadan the association supported many families with food items and money." },
      // TODO: dates for Friday food drives, house renovations and water wells not provided
    ],
  },
  mission: {
    sectionTitle: "What we stand for",
    missionStatement:
      "To uplift orphans, impoverished families and underserved community members in Jimma Zone by providing essential food and holiday relief, safe housing, clean water infrastructure and educational support, turning community compassion into sustainable, ongoing charity (Sadaqah Jariyah).",
    visionStatement:
      "A compassionate and resilient community in Yebu and beyond, where orphans, vulnerable households and students have reliable access to food security, dignified shelter, clean water, and quality religious and academic education. Ahlel Kheyir aims to grow from a small association into a larger, more accessible and far-reaching charity organization.",
    pillars: [
      { id: "m1", title: "Support for the Needy", description: "Food, clothing and holiday support for the needy, low-income families and orphans.", icon: "nutrition" },
      { id: "m2", title: "Housing & Water", description: "Safe homes for vulnerable families and clean water at local mosques.", icon: "shield" },
      { id: "m3", title: "Education", description: "Support for deresas (Islamic schools and their students) and community education programs.", icon: "book" },
    ],
  },
  contact: {
    sectionTitle: "Contact the Ahlel Kheyir team",
    address: "Yebu (የቡ), Manna Woreda, Jimma Zone, Oromia, Ethiopia",
    phones: ["+251 96 065 1019", "+251 94 888 6249", "+251 95 505 5546"],
    email: "dammallashermiyas701@gmail.com",
    mapEmbedUrl: "https://www.google.com/maps?q=7.7563,36.7766&z=15&output=embed",
    officeHours: "Monday–Friday, 8:00 AM–6:00 PM",
  },
  volunteer: {
    sectionTitle: "Volunteer with us",
    // ESTIMATE (not from the charity's records): "more than 200" members was supplied by the project owner; replace with the real count before launch
    sectionSubtitle: "Anyone can join and contribute, whatever their religion. Choose an area, share your skills, and join more than 200 youth and community members serving orphans and families in need.",
    servicePillars: [
      { id: "vp1", title: "Caregiving", description: "Direct support for children, elders and family care." },
      { id: "vp2", title: "Professional support", description: "Skills sharing, admin help and strategy support." },
      { id: "vp3", title: "Community outreach", description: "Campaigns, events and fundraiser logistics." },
    ],
    skillOptions: ["Teaching", "Healthcare", "Community outreach", "Photography", "Administration", "Counselling"],
    availabilityOptions: ["Weekdays", "Weekends", "Evenings", "One-off events"],
  },
};

/**
 * Single source of truth for every organization-specific string, figure,
 * link and image URL on the site. To reuse this template for a different
 * organization, this file (plus donationContent.ts) is the only file that
 * needs to change.
 *
 * The type below is inferred from the literal above rather than hand-written
 * against src/types/schema.ts. Several sections (navbar, hero, about,
 * mission, contact) are still shaped to satisfy the generic interfaces in
 * schema.ts, since the swappable "variable" section renderers are typed
 * against those interfaces — so field names there (e.g. `subHeadline`,
 * `backgroundMedia`) must be kept in sync with schema.ts. Other sections
 * (programs, impact, gallery, events, footer, volunteer, admin, seo) are
 * consumed directly and only need to stay internally consistent.
 */
export type OrgContent = typeof orgContent;
