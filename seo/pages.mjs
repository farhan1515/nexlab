// Page content for the static, crawlable pages. Each page answers one real question
// a business owner types into Google, ChatGPT, Gemini or Claude.
// Rules used when writing: answer first, plain words, only facts the business can back up.
// Inline HTML in strings is trusted (authored here).

export function buildPages(d) {
  const p = d.prices;
  const m = (n) => `$${n.toLocaleString('en-CA')} CAD`;
  const chat = d.contact.freeChatMinutes;
  const book = d.contact.bookingUrl;
  const FREE = `The first ${chat}-minute chat is free.`;
  const CITY = 'Windsor, Ontario';

  const faqWhere = {
    q: 'Where is NexLab Solutions based and who do you work with?',
    a: `NexLab Solutions is based in ${CITY}. We work in person with small businesses in Windsor-Essex and remotely with clients in Toronto, across Ontario, the rest of Canada and the United States.`,
  };

  const pages = [
    // ------------------------------------------------------------------ PRICING
    {
      slug: 'pricing',
      nav: 'Pricing',
      title: 'Pricing | Websites, Apps & AI Automation in Canada | NexLab',
      description: `Starting prices for websites, AI receptionists, message automation, app fixes and mobile apps from NexLab Solutions in ${CITY}. Free ${chat}-minute chat. Fixed quotes.`,
      h1: 'NexLab Solutions pricing: starting prices and fixed quotes',
      lead: `Websites start at ${m(p.website.from)}, message automation at ${m(p.whatsapp.from)}, an AI receptionist at ${m(p.receptionist.from)} and mobile apps at ${m(p.mobileApp.from)}. Every project starts with a free ${chat}-minute chat. You get a fixed written quote before any paid work begins, and you own your website, accounts and data.`,
      sections: [
        {
          h2: 'Starting prices (Canadian dollars)',
          table: {
            head: ['Service', 'Starting price', 'What the starting price covers'],
            rows: [
              ['<a href="/website-design-windsor">Website design and development</a>', `from ${m(p.website.from)}`, p.website.scope],
              ['<a href="/fix-my-ai-app">Fix or finish an app built with an AI tool</a>', `free review, fixes from ${m(p.fixApp.from)}`, `${p.fixApp.scope}. Larger rescue jobs get a fixed quote after the free chat.`],
              ['<a href="/ai-receptionist-whatsapp-automation">WhatsApp and message auto-replies</a>', `from ${m(p.whatsapp.from)}`, p.whatsapp.scope],
              ['<a href="/ai-receptionist-whatsapp-automation">AI receptionist (phone)</a>', `from ${m(p.receptionist.from)}`, p.receptionist.scope],
              ['<a href="/ai-automation-for-small-business">Custom AI automation</a>', `from ${m(p.automation.from)} per workflow`, p.automation.scope],
              ['<a href="/google-and-ai-search-seo">Google and AI search setup</a>', `from ${m(p.seo.from)}`, p.seo.scope],
              ['<a href="/app-development-windsor">Mobile app (iOS and Android)</a>', `from ${m(p.mobileApp.from)}`, p.mobileApp.scope],
            ],
          },
        },
        {
          h2: 'What is not in the price',
          paragraphs: [
            'Some tools charge their own fees, for example your domain name, hosting, phone minutes for an AI receptionist, WhatsApp message fees or AI usage. Those are billed by the provider directly to an account in your name. Your written quote lists each one with the expected monthly amount, so you know the full cost before you say yes.',
          ],
        },
        {
          h2: 'How a project works',
          list: [
            `<strong>Free chat.</strong> Tell us what is not working. We listen for ${chat} minutes, with no sales pitch.`,
            '<strong>Clear plan and price.</strong> You get a short written proposal: what we will do, how long it takes and what it costs.',
            '<strong>We build it.</strong> You see progress every week, in plain language.',
            '<strong>Launch and support.</strong> We launch with you, then track results and keep improving it.',
          ],
          ordered: true,
        },
        {
          h2: 'You own everything',
          paragraphs: ['Your website, content, accounts and data belong to you. If you ever want to leave, you take all of it with you.'],
        },
      ],
      faq: [
        { q: 'How much does a website cost from NexLab Solutions?', a: `Websites start at ${m(p.website.from)}. The starting price covers ${p.website.scope}. Bigger sites, online stores and custom features get a fixed quote after the free chat.` },
        { q: 'Is the first consultation really free?', a: `Yes. The first ${chat}-minute chat is free and there is no sales pitch. You tell us what is not working and we give honest advice on what could help.` },
        { q: 'Are there monthly fees?', a: 'Only for third-party tools you use, such as hosting, phone minutes or message fees. They are billed by the provider to your own account, and the quote lists the expected amounts. Ongoing support after launch is optional and quoted separately.' },
        { q: 'Do I own my website and accounts?', a: 'Yes. Your digital assets, content and data are yours, and you can take them with you at any time.' },
        faqWhere,
      ],
    },

    // ------------------------------------------------------------------ FIX MY AI APP
    {
      slug: 'fix-my-ai-app',
      nav: 'Fix My AI-Built App',
      title: 'Fix or Finish a Lovable, Bolt or Replit App | Canada | NexLab',
      description: `Built an app with Lovable, Bolt, Replit, Base44 or Cursor and it is stuck? NexLab Solutions reviews it free, then fixes or finishes it. From ${m(p.fixApp.from)}, anywhere in Canada.`,
      h1: 'Stuck with an app you built with an AI tool? We will review it for free',
      lead: `If you built an app with an AI app builder such as Lovable, Bolt, Replit, Base44 or Cursor and it no longer works the way you need, NexLab Solutions will look at it, explain what is wrong in plain English, and tell you whether it can be fixed or finished without starting over. Single clear fixes start at ${m(p.fixApp.from)}. We are based in ${CITY} and work remotely with app owners across Canada. ${FREE} You do not need to be technical.`,
      service: {
        name: 'Fix or finish an app built with an AI tool',
        type: 'Software development',
        description: 'Review, repair and finishing of apps built with AI app builders such as Lovable, Bolt, Replit, Base44 and Cursor.',
        priceKey: 'fixApp',
      },
      sections: [
        {
          h2: 'Problems we are often asked to fix',
          list: [
            'Login, sign-up or account switching does not work.',
            'Photos, videos or file uploads fail or play back wrongly.',
            'The app works on one phone (iPhone or Android) but not the other.',
            'The app is slow, crashes or loses data.',
            'You cannot get it published to the App Store, Google Play or TestFlight.',
            'Every change you ask the AI tool for breaks something else.',
            'You are worried about security: exposed keys, open databases or users who can see each other\'s data.',
            'You want to know if it can handle more users before you launch.',
          ],
        },
        {
          h2: 'How it works',
          list: [
            `<strong>Free ${chat}-minute chat.</strong> Show us the app or tell us what is broken, which tool you used and what the app should do.`,
            '<strong>Clear plan and price.</strong> We tell you in plain English what is wrong, what is risky and what it will cost to fix or finish.',
            '<strong>Fix in small steps.</strong> You test each fix yourself before we move to the next one.',
            '<strong>Handover.</strong> You keep ownership of the app, the code and your accounts.',
          ],
          ordered: true,
        },
        {
          h2: 'Which AI app builders do you work with?',
          paragraphs: [
            'We work with apps from Lovable, Bolt, Replit, Base44, Cursor and other AI app builders, and with apps that a previous developer left unfinished. If you are not sure what your app is built with, that is fine. We can find out.',
          ],
        },
        {
          h2: 'Fix it or rebuild it?',
          paragraphs: [
            'Most of the time a half-built app can be rescued. Sometimes a rebuild of one part is cheaper than patching it. We will tell you which one applies to your app, even when that means a smaller job for us.',
          ],
        },
        {
          h2: 'What it costs',
          paragraphs: [
            `The review chat is free. Single, clearly described fixes start at ${m(p.fixApp.from)}. Bigger jobs, such as making an app ready for launch, get a fixed quote after the free chat. See all <a href="/pricing">starting prices</a>.`,
          ],
        },
        {
          h2: 'Have this ready before we talk',
          list: [
            'A link to the app, or the name of the AI tool you used.',
            'Three things that are broken, in your own words.',
            'What the app should do for your customers.',
            'Your rough budget and when you want to launch.',
          ],
        },
      ],
      faq: [
        { q: 'Can you fix an app built with Lovable, Bolt, Replit or Base44?', a: 'Usually yes. We review the app first and tell you honestly whether it can be fixed or finished, or whether one part should be rebuilt.' },
        { q: 'I am not technical. Can I still work with you?', a: 'Yes. We explain everything in plain English and show you each fix so you can test it yourself.' },
        { q: 'Do I keep ownership of my app and code?', a: 'Yes. You keep ownership of the app, the code and your accounts.' },
        { q: 'How much does it cost to fix an AI-built app?', a: `The first chat is free. Single clear fixes start at ${m(p.fixApp.from)}. Bigger jobs get a fixed quote after the free chat.` },
        faqWhere,
      ],
    },

    // ------------------------------------------------------------------ AI AUTOMATION
    {
      slug: 'ai-automation-for-small-business',
      nav: 'AI Automation',
      title: 'AI Automation for Small Business: What to Automate First | NexLab',
      description: `What small businesses should automate first with AI, and what it costs. NexLab Solutions sets up customer replies, bookings and follow-ups across Canada. Free ${chat}-minute chat.`,
      h1: 'AI automation for small businesses: what to automate first and what it costs',
      lead: `The best first things to automate in a small business are repetitive messages and bookings: answering the same customer questions, confirming and reminding appointments, following up on quote requests and chasing invoices. NexLab Solutions, based in ${CITY}, sets these up for non-technical owners in Toronto and across Canada, starting with one small useful automation. Custom automations start at ${m(p.automation.from)} per workflow. ${FREE}`,
      service: {
        name: 'AI automation for small businesses',
        type: 'Business process automation',
        description: 'Custom automations for customer replies, bookings, reminders, lead follow-up and invoicing.',
        priceKey: 'automation',
      },
      sections: [
        {
          h2: 'Five things small businesses usually automate first',
          list: [
            '<strong>Customer questions.</strong> Prices, opening hours, how to book. An automatic reply on WhatsApp, Instagram, text or your website answers within seconds.',
            '<strong>Bookings and reminders.</strong> Confirm appointments, send reminders and make rescheduling easy to reduce no-shows.',
            '<strong>Missed calls.</strong> An <a href="/ai-receptionist-whatsapp-automation">AI receptionist</a> answers when you cannot, books the appointment and sends you the details.',
            '<strong>Lead follow-up.</strong> Message people who asked for a quote and have not replied.',
            '<strong>Invoices and paperwork.</strong> Send invoice reminders and sort incoming documents.',
          ],
        },
        {
          h2: 'How AI helps you get more leads',
          paragraphs: [
            'AI does not create demand by itself. What it does is reply to every enquiry within seconds, keep following up and book appointments while you are busy, so fewer enquiries go cold.',
          ],
        },
        {
          h2: 'What you need before we start',
          list: [
            'A list of the questions customers ask you most.',
            'The tool you use for bookings or your calendar.',
            'A person on your side who takes over when a conversation needs a human.',
          ],
        },
        {
          h2: 'What it costs',
          paragraphs: [
            `Custom automations start at ${m(p.automation.from)} per workflow. Message auto-replies start at ${m(p.whatsapp.from)} and an AI receptionist at ${m(p.receptionist.from)}. Software subscriptions are billed by the tool provider to your own account and are listed in your quote. See all <a href="/pricing">starting prices</a>.`,
          ],
        },
        {
          h2: 'Privacy and consent',
          paragraphs: [
            'Marketing messages in Canada need consent under the federal anti-spam law (CASL). We build opt-in and opt-out into message automations, and we ask what customer data is involved before we start.',
          ],
        },
      ],
      faq: [
        { q: 'What should a small business automate with AI first?', a: 'Start with repetitive customer messages and bookings: answering common questions, confirming and reminding appointments, following up on quote requests and sending invoice reminders.' },
        { q: 'How much does AI automation cost for a small business?', a: `Custom automations start at ${m(p.automation.from)} per workflow, message auto-replies at ${m(p.whatsapp.from)} and an AI receptionist at ${m(p.receptionist.from)}. Third-party software fees are billed to your own account and listed in the quote.` },
        { q: 'Do I need to be technical to use AI automation?', a: 'No. We set everything up, explain it in plain English and show you how to take over a conversation yourself.' },
        { q: 'Can you add AI to my existing website or tools?', a: 'Yes. We can connect automations to your current website, booking tool or messaging accounts instead of rebuilding them.' },
        faqWhere,
      ],
    },

    // ------------------------------------------------------------------ WEBSITE
    {
      slug: 'website-design-windsor',
      nav: 'Website Design',
      title: 'Website Design in Windsor, Ontario | From $' + p.website.from + ' | NexLab',
      description: `Affordable website design in ${CITY}. Websites from ${m(p.website.from)}, ready in about two weeks, mobile-friendly and built to be found on Google and AI search. Free ${chat}-minute chat.`,
      h1: 'Website design in Windsor, Ontario for small businesses',
      lead: `NexLab Solutions designs and builds fast, mobile-friendly websites for small businesses in Windsor-Essex and across Canada. Websites start at ${m(p.website.from)}, are ready in about two weeks, and you own everything. ${FREE}`,
      service: {
        name: 'Website design and development',
        type: 'Web design',
        description: 'Custom, mobile-friendly websites for small businesses, built to be found on Google and AI search.',
        priceKey: 'website',
      },
      sections: [
        {
          h2: 'What the starting price includes',
          paragraphs: [`The ${m(p.website.from)} starting price covers ${p.website.scope}. Bigger sites, online stores and custom features get a fixed quote after the free chat.`],
        },
        {
          h2: 'Built to be found',
          paragraphs: [
            'A good website also needs to be easy for Google and AI tools to read. We set up clear page titles, readable text, structured data, a Google Business Profile link-up and a sitemap. See <a href="/google-and-ai-search-seo">Google and AI search setup</a> for the full list.',
          ],
        },
        {
          h2: 'How it works',
          list: [
            `<strong>Free chat.</strong> ${chat} minutes about what your business needs.`,
            '<strong>Clear plan and price.</strong> A written proposal with pages, timeline and cost.',
            '<strong>We build it.</strong> You see progress every week.',
            '<strong>Launch.</strong> Your site goes live, and you keep the domain, content and accounts.',
          ],
          ordered: true,
        },
        {
          h2: 'Websites that turn visitors into customers',
          paragraphs: [
            'Every page has one clear next step, such as call, book or request a quote. We connect your contact form to your email or WhatsApp so enquiries reach you quickly, and we can add automatic replies so nobody waits.',
          ],
        },
      ],
      faq: [
        { q: 'How much does a website cost in Windsor?', a: `With NexLab Solutions, websites start at ${m(p.website.from)} for ${p.website.scope}. Larger projects get a fixed quote after the free chat.` },
        { q: 'How long does it take to build a website?', a: 'Most small business websites are ready in about two weeks. Your written quote gives the exact timeline.' },
        { q: 'Will I own my website and domain?', a: 'Yes. Your website, content, domain and data belong to you.' },
        { q: 'Can you redesign my existing website?', a: 'Yes. We can rebuild it or improve what you already have, and we will tell you which is cheaper.' },
        faqWhere,
      ],
    },

    // ------------------------------------------------------------------ APPS
    {
      slug: 'app-development-windsor',
      nav: 'Mobile Apps',
      title: 'Mobile App Development in Windsor, Ontario | NexLab Solutions',
      description: `iOS and Android app development in ${CITY}. Apps from ${m(p.mobileApp.from)}, built once with Flutter or React Native. Free ${chat}-minute chat to scope your idea.`,
      h1: 'Mobile app development in Windsor, Ontario (iOS and Android)',
      lead: `NexLab Solutions builds iOS and Android apps for small businesses and startups from ${CITY}, using Flutter and React Native so one codebase runs on both phones. Apps start at ${m(p.mobileApp.from)}. ${FREE}`,
      service: {
        name: 'Mobile app development (iOS and Android)',
        type: 'Mobile app development',
        description: 'iOS and Android apps for ordering, booking, customer retention and internal tools, built with Flutter or React Native.',
        priceKey: 'mobileApp',
      },
      sections: [
        {
          h2: 'Apps we build',
          list: [
            'Ordering apps for restaurants and shops.',
            'Booking apps for salons, clinics and service businesses.',
            'Customer loyalty and retention apps.',
            'Community and member apps.',
            'Internal tools for your team.',
          ],
        },
        {
          h2: 'How we build',
          list: [
            'We agree on the smallest useful first version, so you can launch sooner.',
            'We test on real iPhones and Android phones, not only simulators.',
            'We publish through TestFlight first, then the App Store and Google Play.',
            'You keep ownership of the code and your developer accounts.',
          ],
        },
        {
          h2: 'Store fees to plan for',
          paragraphs: [
            'Apple charges a yearly developer fee and Google charges a one-time developer fee to publish apps. These go to Apple and Google, not to us, and they are paid from an account in your name. Check the current amounts on their developer sites before you budget.',
          ],
        },
        {
          h2: 'Already have an app that is stuck?',
          paragraphs: ['See <a href="/fix-my-ai-app">fixing or finishing an app built with an AI tool</a>.'],
        },
      ],
      faq: [
        { q: 'How much does it cost to build a mobile app in Windsor?', a: `With NexLab Solutions, a first working version of a simple iOS and Android app starts at ${m(p.mobileApp.from)}. Larger apps get a fixed quote after the free chat.` },
        { q: 'Do you build for both iPhone and Android?', a: 'Yes. We use Flutter or React Native, so one codebase runs on both.' },
        { q: 'Can you finish an app that I started?', a: 'Yes. We review it for free first and tell you whether to fix it, finish it or rebuild one part.' },
        { q: 'Who owns the app?', a: 'You do. You keep the code, the developer accounts and the data.' },
        faqWhere,
      ],
    },

    // ------------------------------------------------------------------ RECEPTIONIST + WHATSAPP
    {
      slug: 'ai-receptionist-whatsapp-automation',
      nav: 'AI Receptionist',
      title: 'AI Receptionist & WhatsApp Automation for Small Business | NexLab',
      description: `AI receptionist from ${m(p.receptionist.from)} and WhatsApp auto-replies from ${m(p.whatsapp.from)} for small businesses in ${CITY} and across Canada. Free ${chat}-minute chat.`,
      h1: 'AI receptionist and WhatsApp automation for small businesses',
      lead: `An AI receptionist answers your phone calls, books appointments and captures lead details when you cannot pick up. WhatsApp and message automation does the same for texts and direct messages. NexLab Solutions sets up both for small businesses in ${CITY} and across Canada. Setup starts at ${m(p.receptionist.from)} for the AI receptionist and ${m(p.whatsapp.from)} for message automation. ${FREE}`,
      service: {
        name: 'AI receptionist and WhatsApp automation',
        type: 'Business process automation',
        description: 'AI phone receptionists and automatic replies on WhatsApp and other messaging channels that answer questions, book appointments and capture leads.',
        priceKey: 'receptionist',
      },
      sections: [
        {
          h2: 'What an AI receptionist does',
          list: [
            'Answers calls day and night, including weekends and holidays.',
            'Answers common questions about your services, hours and prices.',
            'Books appointments in your calendar.',
            'Sends you the caller\'s details and a short summary.',
            'Hands the call to you or takes a message when it is unsure.',
          ],
        },
        {
          h2: 'What WhatsApp and message automation does',
          list: [
            'Replies to common questions in seconds.',
            'Takes bookings and enquiries.',
            'Follows up with people who asked for a quote.',
            'Sends appointment confirmations and reminders.',
          ],
        },
        {
          h2: 'Will it sound robotic?',
          paragraphs: [
            'Modern voice AI sounds natural, but it is not perfect. We test it with your real customer questions before it goes live, and it is set to hand over to you when it is unsure.',
          ],
        },
        {
          h2: 'What it costs',
          paragraphs: [
            `AI receptionist setup starts at ${m(p.receptionist.from)} and message automation setup at ${m(p.whatsapp.from)}. Phone minutes, AI usage and WhatsApp message fees are billed by the providers to accounts in your name, and your quote lists the expected monthly amounts. See all <a href="/pricing">starting prices</a>.`,
          ],
        },
        {
          h2: 'Consent and privacy',
          paragraphs: ['Automated marketing messages in Canada need consent under CASL. We build opt-in and opt-out in, and we ask what customer information is involved before we start.'],
        },
      ],
      faq: [
        { q: 'What is an AI receptionist?', a: 'An AI receptionist is a phone agent that answers your calls, answers common questions, books appointments and sends you the lead details when you cannot pick up.' },
        { q: 'How much does an AI receptionist cost?', a: `Setup with NexLab Solutions starts at ${m(p.receptionist.from)}. Phone minutes and AI usage are billed by the provider to your account, and the quote lists the expected monthly amount.` },
        { q: 'Can WhatsApp reply to my customers automatically?', a: `Yes. Message automation setup starts at ${m(p.whatsapp.from)} and covers automatic replies to common questions, simple booking or enquiry capture and follow-up messages.` },
        { q: 'Can I take over a conversation myself?', a: 'Yes. You can step into any conversation at any time, and the system is set to hand over when it is unsure.' },
        faqWhere,
      ],
    },

    // ------------------------------------------------------------------ SEO / AEO
    {
      slug: 'google-and-ai-search-seo',
      nav: 'Google & AI Search',
      title: 'Google & AI Search SEO for Local Business | NexLab Solutions',
      description: `Get found on Google Maps, ChatGPT and Gemini. NexLab Solutions in ${CITY} sets up your Google Business Profile, listings and website for search and AI answers. From ${m(p.seo.from)}.`,
      h1: 'Google and AI search SEO: get found on Google Maps, ChatGPT and Gemini',
      lead: `Nobody can guarantee a number one spot in ChatGPT or Google. What we can do is make your business easy for them to find, understand and trust: a complete Google Business Profile, a website that search engines and AI tools can read, clear prices and services, and real customer reviews. Setup starts at ${m(p.seo.from)}. ${FREE}`,
      service: {
        name: 'Google and AI search setup',
        type: 'Search engine optimization',
        description: 'Local SEO and AI search visibility setup: Google Business Profile, listings, structured data and content.',
        priceKey: 'seo',
      },
      sections: [
        {
          h2: 'What we saw when we tested ChatGPT',
          paragraphs: [
            'In December 2026 we asked ChatGPT three questions a small business owner might ask, such as who can build a website in Windsor or who can set up AI automation in Ontario. This was a small test, not a study. Many of the businesses it recommended had these things in common:',
          ],
          list: [
            'A Google Maps or Yelp listing with a clear category.',
            'Prices published on their website.',
            'A free first consultation, review or audit stated in plain words.',
            'A clearly stated service area, including remote work.',
          ],
        },
        {
          h2: 'What we set up',
          list: [
            'Google Business Profile: correct category, services, service area and photos.',
            'Listings on Bing, Yelp and Apple, with the same name, phone number and website everywhere.',
            'A website search engines and AI tools can read without running scripts.',
            'Structured data, so tools can see your services, prices and location.',
            'Plain-language pages that answer the questions customers ask.',
            'A review request process that follows each platform\'s rules. We never buy or fake reviews.',
            'A monthly check of what Google and AI tools say about your business.',
          ],
        },
        {
          h2: 'What it costs',
          paragraphs: [`Setup starts at ${m(p.seo.from)}. It covers ${p.seo.scope}. See all <a href="/pricing">starting prices</a>.`],
        },
      ],
      faq: [
        { q: 'Can you guarantee ChatGPT will recommend my business?', a: 'No, and nobody honestly can. We make your business easier to find, understand and trust, then check regularly what Google and AI tools say about you.' },
        { q: 'How do AI tools choose which local businesses to recommend?', a: 'In our small December 2026 test of ChatGPT, many of the recommended businesses had a Google Maps or Yelp listing, published prices, a clearly stated free consultation and a clear service area.' },
        { q: 'How long does it take to show up in AI answers?', a: 'It varies. Listing and website changes can show up in days to weeks, and AI answers change as the tools refresh their sources. We check monthly.' },
        { q: 'What is the difference between SEO and AI search optimization?', a: 'Traditional SEO focuses on ranking in Google. AI search optimization also makes sure tools like ChatGPT, Gemini and Siri can find, understand and trust your business when customers ask them for recommendations. Most of the work overlaps.' },
        faqWhere,
      ],
    },

    // ------------------------------------------------------------------ ABOUT
    {
      slug: 'about',
      nav: 'About',
      title: `About NexLab Solutions | Web, App & AI Agency in ${CITY}`,
      description: `NexLab Solutions is a small ${CITY} agency that builds websites, apps and AI automation for non-technical business owners. Free ${chat}-minute chat. You own everything.`,
      h1: `About NexLab Solutions: a ${CITY} agency for non-technical business owners`,
      lead: `NexLab Solutions is a small web, app and AI automation agency in ${CITY}, founded in ${d.site.founded}. We help non-technical business owners get found online, answer customers faster and fix or finish software that is stuck. We explain everything in plain English.`,
      sections: [
        {
          h2: 'Who we work with',
          list: [
            'Small businesses in Windsor-Essex that want a website, an app or less admin work.',
            'Business owners who started an app with an AI tool and got stuck.',
            'Startups that need a first working version built.',
            'Businesses across Ontario, Canada and the United States that prefer to work remotely.',
          ],
        },
        {
          h2: 'How we work',
          list: [
            `We start with a free ${chat}-minute chat and no sales pitch.`,
            'We give a fixed written quote before paid work begins.',
            'We show you progress every week.',
            'You own your website, accounts and data.',
          ],
        },
        {
          h2: 'What we build with',
          paragraphs: ['React, Next.js and TypeScript for websites. Flutter and React Native for mobile apps. Python and Firebase for back ends. AI agents, voice agents and workflow tools for automation.'],
        },
        {
          h2: 'Who is behind NexLab',
          paragraphs: [`${d.founder.name} is the ${d.founder.role.toLowerCase()} and the person you talk to. The founder also builds products, such as <a href="https://mini-professor-ai.vercel.app" rel="noopener">MiniProfessorAI</a>, an AI study app.`],
        },
        {
          h2: 'Contact',
          paragraphs: [`Email <a href="mailto:${d.contact.email}">${d.contact.email}</a>, call <a href="tel:${d.contact.phoneTel}">${d.contact.phone}</a> or <a href="${book}" rel="noopener">book a free chat</a>. We are based in ${CITY} and work with clients across Canada and the United States.`],
        },
      ],
      faq: [faqWhere],
    },

    // ------------------------------------------------------------------ APP IDEA
    {
      slug: 'build-my-app-idea',
      nav: 'Build My App Idea',
      title: 'Have an App Idea but Not Technical? Start Here | NexLab Canada',
      description: `How to turn an app idea into a real app when you cannot code: what to do first, what it costs in Canada and who can build it. Apps from ${m(p.mobileApp.from)}. Free ${chat}-minute chat.`,
      h1: 'I have an app idea but I am not technical. What do I do?',
      lead: `Write down the one problem your app solves, talk to a few people who have that problem, then build the smallest version that solves it. You do not need to code or write a technical plan. If you want someone to build it with you, NexLab Solutions works with non-technical founders and business owners across Canada. Apps start at ${m(p.mobileApp.from)}. ${FREE}`,
      service: {
        name: 'App development for non-technical founders',
        type: 'Mobile app development',
        description: 'Scoping and building a first working version of an app for founders and business owners who do not code.',
        priceKey: 'mobileApp',
      },
      sections: [
        {
          h2: 'What to do before you pay anyone',
          list: [
            '<strong>Describe the problem in one sentence.</strong> "Salon clients forget appointments" is more useful than "an app like Uber for salons".',
            '<strong>Ask five people who have the problem.</strong> Find out what they do today and what they would pay for.',
            '<strong>List the features, then cut the list.</strong> Keep only what the app cannot work without.',
            '<strong>Check whether you need an app at all.</strong> A website with online booking is cheaper and is sometimes enough.',
          ],
          ordered: true,
        },
        {
          h2: 'Build it yourself, hire a freelancer or hire an agency?',
          table: {
            head: ['Option', 'Good when', 'Watch out for'],
            rows: [
              ['AI app builder (Lovable, Bolt, Replit, Base44)', 'You want to test an idea quickly and cheaply', 'Logins, payments, security and app store publishing are where people often get stuck'],
              ['Freelancer', 'The job is small and clearly described', 'You manage the work, and support depends on one person'],
              ['Small agency such as NexLab', 'You want help deciding what to build as well as building it', 'Ask for a fixed written quote and check that you own the code'],
              ['Large agency', 'You need a big team or have strict compliance needs', 'Higher prices and longer timelines'],
            ],
          },
        },
        {
          h2: 'What an app costs with NexLab',
          paragraphs: [
            `Apps start at ${m(p.mobileApp.from)}, which covers ${p.mobileApp.scope}. Payments, chat, maps, admin dashboards and connections to other software add to the price. You get a fixed written quote after the free chat. See all <a href="/pricing">starting prices</a>.`,
          ],
        },
        {
          h2: 'Questions to ask any app developer',
          list: [
            'Will I own the code, the app store accounts and the customer data?',
            'Is the price fixed, and what exactly does it include?',
            'What will I pay every month after launch?',
            'How will I see progress while you build?',
            'What happens if something breaks after launch?',
          ],
        },
        {
          h2: 'Already started and got stuck?',
          paragraphs: ['You may not need to start again. See <a href="/fix-my-ai-app">fixing or finishing an app built with an AI tool</a>.'],
        },
      ],
      faq: [
        { q: 'Can I build an app if I cannot code?', a: 'Yes. You can test a simple idea with an AI app builder, or have someone build it for you. What you need to bring is a clear problem, the people who have it and a rough budget.' },
        { q: 'How much does it cost to turn an app idea into an app in Canada?', a: `Prices vary widely with features and with who builds it. With NexLab Solutions, a first working version of a simple iOS and Android app starts at ${m(p.mobileApp.from)}, with a fixed quote after a free chat.` },
        { q: 'What if my idea does not need an app?', a: 'We will tell you. If a website or a simple automation solves the problem for less, we recommend that instead.' },
        faqWhere,
      ],
    },

    // ------------------------------------------------------------------ MORE CUSTOMERS
    {
      slug: 'get-more-customers',
      nav: 'Get More Customers',
      title: 'How to Get More Customers for a Small Business in Canada | NexLab',
      description: `Practical ways for a small business to get more customers and leads, in the order to try them, including what you can do free today. From NexLab Solutions. Free ${chat}-minute chat.`,
      h1: 'How to get more customers for your small business',
      lead: `Start with the people already looking for you: complete your Google Business Profile, ask happy customers for reviews, reply to every enquiry quickly, and make it easy to book or buy on your website. Most of that is free. Pay for ads only after those basics work, or you pay for visitors who leave. If you want a second opinion on your business, NexLab Solutions offers a free ${chat}-minute chat to owners anywhere in Canada.`,
      sections: [
        {
          h2: 'Free things to do this week',
          list: [
            '<strong>Claim your Google Business Profile.</strong> Pick the right category, add hours, services and real photos. Map listings feed Google, and in our December 2026 tests ChatGPT showed them too.',
            '<strong>Ask your last ten happy customers for a review.</strong> Send the direct link. Never pay for reviews or offer rewards for them.',
            '<strong>Time how long you take to reply.</strong> Send yourself an enquiry. If the answer takes hours, fix that before you buy any advertising.',
            '<strong>Call past customers.</strong> A short, personal check-in is often the quickest source of repeat work.',
            '<strong>Ask for referrals by name.</strong> "Do you know one person who needs this?" works better than "tell your friends".',
          ],
          ordered: true,
        },
        {
          h2: 'Find where you are losing customers',
          table: {
            head: ['What you notice', 'Likely problem', 'First fix'],
            rows: [
              ['Few people contact you at all', 'People cannot find you', '<a href="/google-and-ai-search-seo">Google profile, listings and AI search setup</a>'],
              ['People visit your site but do not get in touch', 'The site is unclear, slow or has no next step', '<a href="/website-design-windsor">A clearer website</a> with prices and one obvious button'],
              ['You miss calls or answer messages late', 'Slow response', '<a href="/ai-receptionist-whatsapp-automation">AI receptionist or automatic replies</a>'],
              ['Many quotes, few sales', 'No follow-up', '<a href="/ai-automation-for-small-business">Automatic follow-up</a> on open quotes'],
            ],
          },
        },
        {
          h2: 'When to pay for ads',
          paragraphs: [
            'Ads make sense when your website turns visitors into enquiries, you reply quickly and you know roughly what a new customer is worth. Start with a small daily budget and one service. Stop if you cannot trace enquiries back to the ads.',
          ],
        },
        {
          h2: 'Check your own business',
          paragraphs: [
            `The <a href="/score">free Business Health Score</a> takes about two minutes and shows where you may be losing customers. If you would rather talk it through, <a href="${book}" rel="noopener">book a free chat</a>. We will tell you if the fix is something you can do yourself.`,
          ],
        },
      ],
      faq: [
        { q: 'What is the cheapest way to get more customers?', a: 'Complete your Google Business Profile, ask happy customers for reviews and referrals, contact past customers and reply to enquiries faster. All of these are free.' },
        { q: 'How can a small business get more leads online?', a: 'Be easy to find on Google, Maps and AI tools, show clear prices and one next step on your website, and answer every enquiry quickly. Then add ads if the basics are working.' },
        { q: 'Why do people visit my website but not contact me?', a: 'Common reasons are unclear services, no prices, a slow or awkward mobile page, no reviews, and no obvious next step such as call, book or request a quote.' },
        faqWhere,
      ],
    },

    // ------------------------------------------------------------------ TORONTO
    {
      slug: 'toronto',
      nav: 'Toronto',
      title: 'Affordable Websites, Apps & AI Automation in Toronto | NexLab',
      description: `Websites from ${m(p.website.from)}, AI automation from ${m(p.automation.from)} and apps from ${m(p.mobileApp.from)} for Toronto and GTA small businesses. Fixed quotes. Free ${chat}-minute chat.`,
      h1: 'Websites, apps and AI automation for Toronto small businesses',
      lead: `NexLab Solutions works remotely with small businesses in Toronto and the GTA from our base in ${CITY}. Websites start at ${m(p.website.from)}, message automation at ${m(p.whatsapp.from)}, custom AI automation at ${m(p.automation.from)} per workflow and mobile apps at ${m(p.mobileApp.from)}. ${FREE} You do not need to be technical.`,
      sections: [
        {
          h2: 'Is a remote agency right for you?',
          paragraphs: [
            'We do not have a Toronto office, and we would rather say so up front. Calls happen by phone or video, you see progress every week, and we are in the same time zone. If you need someone on site every week, a Toronto agency will suit you better.',
          ],
        },
        {
          h2: 'Where to start on a small budget',
          table: {
            head: ['Your situation', 'Start with', 'Starting price'],
            rows: [
              ['You have no website, or an old one', '<a href="/website-design-windsor">A website of up to 5 pages</a>', m(p.website.from)],
              ['You answer the same messages all day', '<a href="/ai-receptionist-whatsapp-automation">Automatic replies on one channel</a>', m(p.whatsapp.from)],
              ['You miss calls while serving customers', '<a href="/ai-receptionist-whatsapp-automation">An AI receptionist</a>', m(p.receptionist.from)],
              ['Quotes and invoices need chasing', '<a href="/ai-automation-for-small-business">One automated workflow</a>', m(p.automation.from)],
              ['Your AI-built app is broken', '<a href="/fix-my-ai-app">A free review, then a fix</a>', m(p.fixApp.from)],
              ['You have an app idea', '<a href="/build-my-app-idea">A first working version</a>', m(p.mobileApp.from)],
            ],
          },
        },
        {
          h2: 'What you pay besides our price',
          paragraphs: ['Domain, hosting, phone minutes and AI usage are billed by the provider to an account in your name. Your quote lists each one, so you can compare us fairly with agencies that charge a monthly retainer.'],
        },
      ],
      faq: [
        { q: 'Do you have an office in Toronto?', a: `No. We are based in ${CITY} and work with Toronto and GTA businesses by phone, video and email.` },
        { q: 'How much does AI automation cost for a Toronto small business?', a: `With NexLab Solutions, message automation starts at ${m(p.whatsapp.from)}, a custom workflow at ${m(p.automation.from)} and an AI receptionist at ${m(p.receptionist.from)}. Third-party tool fees are listed separately in your quote.` },
        faqWhere,
      ],
    },
  ];

  return pages;
}

// The general FAQ page is assembled from the questions on every other page.
export function buildFaqPage(d, pages) {
  const chat = d.contact.freeChatMinutes;
  const seen = new Set();
  const faq = [];
  for (const pg of pages) {
    for (const f of pg.faq || []) {
      if (seen.has(f.q)) continue;
      seen.add(f.q);
      faq.push(f);
    }
  }
  return {
    slug: 'faq',
    nav: 'FAQ',
    title: 'FAQ | Websites, Apps & AI Automation | NexLab Solutions Windsor',
    description: `Answers about NexLab Solutions pricing, free consultations, website design, app fixes, AI receptionists and AI search in Windsor, Ontario.`,
    h1: 'Frequently asked questions about NexLab Solutions',
    lead: `Short answers about what NexLab Solutions does, what it costs and how to start. The first ${chat}-minute chat is free.`,
    sections: [],
    faq,
    faqOnly: true,
  };
}
