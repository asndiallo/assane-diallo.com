/** A software project on the home page. */
interface Project {
  name: string;
  body: string;
  stack?: string[];
  link?: { href: string; label: string };
}

export const en = {
  lang: "en",
  /** Label separator; French puts a non-breaking space before the colon. */
  colon: ":",
  /** Wraps quoted words in the language's quotation marks. */
  quoted: (text: string) => `“${text}”`,
  newTab: "(opens in a new tab)",
  photoAlt: "Assane Diallo, wearing round glasses and a navy turtleneck",
  nav: {
    label: "Main",
    skip: "Skip to main content",
    projects: "Projects",
    work: "Client work",
    resources: "Free guides",
    about: "About",
  },
  language: {
    /** Text of the link to the other language, written in that language. */
    switchTo: "Français",
    /** Same, on the narrowest phones. */
    switchToShort: "FR",
    switchLabel: "Lire cette page en français",
    switchLang: "fr",
  },
  theme: {
    label: "Color theme",
    system: "System",
    light: "Light",
    dark: "Dark",
  },
  cta: {
    email: "Email me",
  },
  footer: {
    tagline: "Software engineer. English et français.",
    privacy: "Privacy",
    groups: {
      work: "Work",
      checklist: "Google profile checklist",
      reviewLink: "Your Google review link",
      allResources: "All free guides and tools",
      free: "Free resources",
      about: "About",
    },
  },
  home: {
    meta: {
      title: "Assane Diallo, software engineer: Rails, Node.js, Python",
      /** The line under the headline on the default link-preview card (src/lib/og.ts). */
      ogSubtitle: "Ruby on Rails, Node.js, Python, React Native, Kotlin",
      description:
        "Software engineer with a Master's in Data Engineering & AI. Ruby on Rails, Node.js, Python, PostgreSQL, React Native and Kotlin projects.",
    },
    hero: {
      h1: "I'm Assane. I build APIs, apps and websites.",
      subhead:
        "I'm a software engineer with a Master's in Data Engineering & AI. I like robust APIs, systems that scale, and apps that don't break when users do unexpected things.",
      projects: "See my projects",
    },
    projects: {
      h2: "Some things I've built",
      earlierH2: "Earlier projects",
      stack: "Built with",
      items: [
        {
          name: "Zapitch: a TV player built for the remote",
          body: "An open-source media player for Android TV and Google TV. It connects to the provider you already pay for and comes with no channels. Profiles, a programme guide, movies and shows with resume, and sign-in typed from your phone with a QR code. Your login is encrypted with the device's keystore, and there's no analytics.",
          stack: ["Kotlin", "Android TV", "GPL-3.0"],
          link: { href: "https://github.com/asndiallo/zapitch", label: "Zapitch code on GitHub" },
        },
        {
          name: "YoBool: where luggage space meets community",
          body: "A peer-to-peer platform for sharing spare luggage space. Think Airbnb, but for your suitcase's empty space. I built the backend with Rails 7 in API mode, plus authentication, access control, Stripe Connect payments, and the React Native app.",
          stack: ["Ruby on Rails", "PostgreSQL", "React Native", "Docker"],
        },
        {
          name: "IntelliAPI: making ML models accessible",
          body: "A Django-based REST framework that puts machine learning models behind simple endpoints. ML models should be easy to use, not just easy to build.",
          stack: ["Django", "Python", "REST API"],
        },
      ] as Project[],
      earlier: [
        {
          name: "AIclinix: AI for healthcare",
          body: "A Rails app that helps healthcare professionals with AI-assisted diagnostics.",
        },
        {
          name: "Pantry Pal: an AI cooking assistant",
          body: "Recipe suggestions from the ingredients you already have, using OpenAI's GPT-3.5.",
          link: {
            href: "https://github.com/asndiallo/pantry-pal-server",
            label: "Pantry Pal server code on GitHub",
          },
        },
        {
          name: "Express Food",
          body: "A school project from my Master's in Paris: a food delivery app. I built the backend with Django and MongoDB.",
          link: {
            href: "https://github.com/asndiallo/express-food",
            label: "Express Food code on GitHub",
          },
        },
      ] as Project[],
    },
    proof: {
      h2: "Websites for small businesses",
      body: "I also build websites and set up local search for small businesses. This one is live, with numbers the owner approved.",
      allWork: "See all client work",
    },
    about: {
      h2: "Who I am",
      body: "I'm Assane, a software engineer with a Master's in Data Engineering & AI. I built and grew an SEO-driven ecommerce store to about 800 pages with no ad spend. I speak French and English.",
      more: "More about me",
    },
    contact: {
      h2: "Get in touch",
      body: "Email me, or find me on LinkedIn or GitHub.",
      privacy: "How I handle your details",
    },
  },
  work: {
    meta: {
      title: "Client work: websites and local SEO | Assane Diallo",
      description:
        "Real projects for small businesses: what I built and what changed. Published with each owner's permission.",
    },
    h1: "Client work",
    lead: "Real projects, published with each owner's permission. I only share numbers the owner has approved.",
    empty: "I'm writing up my client projects now.",
  },
  caseStudy: {
    title: (business: string, location: string) => `${business}, ${location}: what changed`,
    metaTitle: (business: string) => `${business}: case study | Assane Diallo`,
    readMore: (business: string) => `See what changed for ${business}`,
    readShort: "Read the case study",
    visit: (business: string) => `Visit the ${business} website`,
    all: "All client work",
    facts: "Project facts",
    services: "Services",
    results: "Results",
    source: "Source",
    inProgress: "In progress",
    /** Shown under a translated quote. With two locales, the original is always the other one. */
    quoteTranslated: "Translated from French.",
    inProgressNote:
      "This project is in progress. I'll add results here once there's enough data and the owner approves them.",
    home: "Home",
  },
  guide: {
    label: "Free guide",
    reviewed: (date: string) => `Last checked against Google's and others' own pages on ${date}.`,
    nextH2: "Check your own profile",
    next: "The free checklist covers the rest of your Google profile. It takes about 10 minutes, with no sign-up.",
    listing: {
      name: "Your business name",
      open: "Open now",
      closes: "Closes 7 PM",
      reviews: "Recent reviews",
    },
    checklist: "Open the free Google checklist",
    summaryH2: "In 30 seconds",
    toc: "On this page",
    callouts: { do: "Do this", saw: "What I saw" },
    sources: "Sources",
    backToText: (n: string) => `Back to the text (source ${n})`,
    anatomy: {
      h2: "What customers see first",
      caption: "Illustration, not a real business. The numbers match the list.",
      parts: [
        "Stars and number of reviews: recent ones count most.",
        'Open now, and when you close: wrong hours drop you from the "Open now" filter.',
        "One line that matches the search: a dish from your menu, a style, or a review.",
        "Buttons: call, order or book, directions. Each one needs to work on a phone.",
      ],
    },
  },
  aboutPage: {
    meta: {
      title: "About Assane Diallo | Software engineer",
      description:
        "I'm Assane, a software engineer with a Master's in Data Engineering & AI. I work in English and French.",
    },
    h1: "About me",
    paragraphs: [
      "I'm Assane, a software engineer with a Master's in Data Engineering & AI. I work with Ruby on Rails, Node.js, Python, PostgreSQL, React Native and Kotlin.",
      "I built and grew an SEO-driven ecommerce store to about 800 pages with no ad spend.",
      "I also build websites for small businesses. That started with family: my cousin does hair and my sister runs an online clothing store, and both do great work that not enough people can find.",
      "What I learned about Google and local search along the way is in the free guides on this site.",
      "I work in English and French.",
    ],
    moreLabel: "My work, and where to find me",
    projectsLink: "Software projects",
  },
  privacy: {
    meta: {
      title: "Privacy | Assane Diallo",
      description:
        "What this site collects (no cookies, no ads) and how I handle your details when you email me.",
    },
    h1: "Privacy",
    lead: "No cookies, no ads, no tracking across sites. When you email me, I use your details only to reply and, if we work together, to do the work.",
    updated: "Last updated",
    site: {
      h2: "What this site collects",
      paragraphs: [
        "Nothing that identifies you. Cloudflare Web Analytics counts visits without cookies: the page viewed, the site you came from, your type of browser and device, and your country. It doesn't follow you to other sites.",
        "Cloudflare also hosts this site, so it handles the technical data every website needs to send you a page, such as your IP address.",
        "If you choose a language or a color theme, that choice is saved in your own browser and never sent to me.",
      ],
    },
    contact: {
      h2: "When you email me",
      body: "I receive your address and your message. My mailbox is hosted by Zoho Mail. I don't sell your details, I don't share them for advertising, and I don't add you to a mailing list.",
    },
    keep: {
      h2: "How long I keep it",
      body: "While we're talking or working together. If we don't end up working together, I delete our messages and your details within 12 months of our last contact. If we do, I keep what the work needs, and invoices and billing records for as long as tax law requires (in Texas, at least 4 years).",
    },
    rights: {
      h2: "Seeing, correcting or deleting your details",
      body: "Ask me at any time what I have about you, or to correct or delete it. This also applies if you contacted me before by WhatsApp or through the booking page.",
    },
    services: {
      h2: "Services involved",
      intro: "Each one has its own privacy policy:",
    },
  },
  checklist: {
    meta: {
      title: "Free Google Business Profile checklist | Assane Diallo",
      description:
        "Check your Google listing the way customers see it: access, hours, photos, reviews, prices and more. About 10 minutes, free, no sign-up.",
    },
    h1: "Google profile checklist",
    lead: (count: number) =>
      `${count} things to check on your Google Business Profile, the listing people see before they call you. About 10 minutes on your phone. Free, no sign-up.`,
    honesty:
      "This checklist tells you what to check, not what to buy. Nobody can honestly guarantee you a ranking on Google, and I don't.",
    mustHave: "Fix first",
    mustHaveNote: "Items marked “Fix first” cost you customers the day they're wrong. Start there.",
    sections: [
      {
        h2: "1. First impression: what people see when they look you up",
        items: [
          {
            must: true,
            title: "You can sign in and edit your profile yourself.",
            body: "If a former employee, a relative or an agency set it up, ask them to add you as an owner. Until you can edit it, nothing else on this list can be fixed.",
          },
          {
            title: "Your business name is spelled the way customers know you.",
            body: "No extra keywords like “best braids in town”. Google's rules forbid it, and it can get a profile suspended.",
          },
          {
            title: "Your main category is the most specific one that fits.",
            body: "For example “Mexican restaurant”, not just “Restaurant”. Then add the other categories that match what you really do.",
          },
          {
            must: true,
            title: "At least one real photo of your work, your team or your place.",
            body: "Not only a logo or a stock picture. Real photos show a stranger you're real before they call.",
          },
          {
            title: "Your description says what you do, who it's for and where.",
            body: "In your own words. No text copied from another site.",
          },
        ],
      },
      {
        h2: "2. Can they reach you?",
        items: [
          {
            must: true,
            title: "Your hours are right, holidays included.",
            body: "Use special hours for holidays. Wrong hours are the fastest way to lose a customer who drove over.",
          },
          {
            must: true,
            title: "The phone number works, and it's the one you answer.",
            body: "Call it from another phone to be sure.",
          },
          {
            must: true,
            title: "There's an easy way to call or book.",
            body: "A Call button, a booking link, or both. If you take bookings on another site, the link goes straight to it, not to your home page.",
          },
          {
            title: "Your website link works and opens a useful page.",
            body: "Services, prices or booking: what a customer wants. Not a dead page.",
          },
          {
            title: "The pin on Google Maps sits on your front door.",
            body: "And the address is right. If you go to your customers instead, your service area is set and your home address is hidden.",
          },
        ],
      },
      {
        h2: "3. Trust: why a stranger picks you over the place next door",
        items: [
          {
            title: "At least one review from the last 3 months.",
            body: "Old reviews alone make a business look closed. Ask every customer, not only the happy ones, and never pay or offer a discount for a review: Google forbids both.",
          },
          {
            title: "Every review has a reply.",
            body: "Thank the good ones. Answer the bad ones calmly, in public.",
          },
          {
            title: "Prices, or a price range, are easy to find.",
            body: "On your profile, your website or your posts. “Call for price” on everything costs you calls.",
          },
          {
            title: "Your attributes are set.",
            body: "For example “Identifies as Black-owned”, “Identifies as women-owned”, “Wheelchair-accessible entrance”, or the payments you accept. They help the right customers find you.",
          },
          {
            title: "Something new in the last month.",
            body: "A post, a photo, an offer. A profile that hasn't changed in a year looks abandoned.",
          },
        ],
      },
      {
        h2: "4. Found by new customers",
        items: [
          {
            title: "You show up when you search the way a new customer does.",
            body: "On your phone, try “[your service] near me” or “[your service] [your town]”, not your business name. That's the search that brings people who don't know you yet.",
          },
          {
            title: "Your services are listed on your profile.",
            body: "Use the words customers actually search for, not only your own names for them.",
          },
          {
            title: "Your name, phone and website match everywhere.",
            body: "On Google, Facebook, Instagram, Yelp and your website. An old number on Yelp sends customers to the wrong place, and mixed information doesn't help you on Google.",
          },
          {
            title: "Your business has only one Google profile.",
            body: "Search your name on Google Maps. An old listing with a former address or phone number splits your reviews and sends people to the wrong place.",
          },
        ],
      },
      {
        h2: "5. What AI assistants like ChatGPT say about you",
        items: [
          {
            title: "You've asked ChatGPT what your customers would ask.",
            body: "Try “[your service] in [your town]”, then ask about your business by name. Check the hours, phone and address it gives. If they're wrong, fix them at the source: your website and your listings, Yelp included. ChatGPT reads them.",
          },
          {
            title: "If ChatGPT already lists your business, you've claimed the listing.",
            body: "It's free, from your own ChatGPT account, for businesses in the US that already have a listing. Claiming it lets you keep your details right. It doesn't make ChatGPT recommend you more, and nobody can promise what an AI will say.",
          },
        ],
      },
    ] as { h2: string; items: { title: string; body: string; must?: boolean }[] }[],
    score: {
      h2: "Your score",
      live: (checked: number, total: number) => `${checked} of ${total} checked.`,
      mustLeft: (left: number) =>
        left === 1
          ? "1 “Fix first” item left: start there."
          : `${left} “Fix first” items left: start there.`,
      range: (from: number, to: number) => `${from} to ${to} checked`,
      under: (n: number) => `Under ${n}`,
      good: "In good shape. Keep the reviews and the posts coming.",
      fair: "A few quick fixes will show fast. Start with the “Fix first” items, then one review reply.",
      poor: "Your profile is probably costing you calls. Fix the “Fix first” items, then work down the list.",
    },
  },
  resources: {
    meta: {
      title: "Free Google guides and tools | Assane Diallo",
      description:
        "Free, no sign-up: a Google profile checklist, your review link and QR code, and a guide for your kind of business. Do it yourself, in plain language.",
    },
    h1: "Free guides and tools",
    lead: "Everything here is free, with no sign-up. Check your Google profile yourself, get your review link, and read the guide written for your kind of business.",
    tools: "Tools you can use today",
    guides: "Guides by business type",
  },
  reviewLink: {
    meta: {
      title: "Get your Google review link and QR code | Assane Diallo",
      description:
        "Where to find the free review link and QR code Google makes for your business, where to use them, and the rules to follow. 5 minutes, no sign-up.",
    },
    h1: "Your Google review link and QR code",
    lead: "Google makes a link and a QR code that open the review form for your business. They're free and take about 5 minutes to get. Here's where to find them, where to use them, and the rules to follow.",
    honesty:
      "You don't need an app or a paid tool for this. Google gives you both, and nobody can sell you better reviews.",
    steps: {
      h2: "1. Get the link and the QR code",
      items: [
        "Use a computer. For now, Google only makes the QR code in a computer browser, not on a phone.",
        "Sign in with the Google account that manages your profile, and open your Business Profile.",
        "Select “Read reviews”, then “Get more reviews”.",
        "To copy the link, select “Copy”. Paste it somewhere you'll find it on your phone, like a note or a message to yourself.",
        "To save the QR code, right-click it and choose “Save image as…”.",
      ],
      access: "Can't edit your profile? Fix that first: it's the first item on the",
      accessLink: "Google profile checklist",
      share:
        "Use this link, not the Share button on Google Maps: that one opens your profile, and the customer still has to find where to write a review.",
      checked: "Steps checked against Google's help page on November 17, 2026.",
      source: "Google's help page",
      changes:
        "Google often renames its buttons: if one looks different, look for “reviews” on your profile.",
    },
    where: {
      h2: "2. Where to use it",
      items: [
        "In a text or WhatsApp message right after the visit, while it's fresh.",
        "On receipts and invoices.",
        "Printed by the counter, on the tables or by the door.",
        "At the end of a thank-you email or a chat with a customer.",
      ],
      messageIntro: "A short message you can copy, then change to sound like you:",
      messages: [
        {
          lang: "en",
          label: "",
          text: "Thank you for choosing [your business]! If you have a minute, a review on Google helps other people find us: [your link]",
        },
      ],
    },
    rules: {
      h2: "3. Google's rules",
      intro:
        "Google removes reviews that break these rules. They apply to you and to anyone working for you.",
      items: [
        "Ask every customer the same way, not only the ones you know are happy.",
        "No discount, gift or free service in exchange for a review, even an honest one.",
        "Don't tell customers what to write, and don't give your staff a number of reviews to get.",
        "No reviews from yourself, your staff or anyone paid by the business.",
      ],
      source: "Google's rules for reviews",
    },
  },
};

export type Dictionary = typeof en;
