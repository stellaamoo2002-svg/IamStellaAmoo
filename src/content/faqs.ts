/**
 * FREQUENTLY ASKED QUESTIONS
 * Edit the questions and answers below. Groups appear in this order.
 */

export type Faq = { q: string; a: string }
export type FaqGroup = { id: string; title: string; items: Faq[] }

export const faqGroups: FaqGroup[] = [
  {
    id: 'websites',
    title: 'Websites',
    items: [
      {
        q: 'Can you design a new website for my business?',
        a: 'Yes. I design clear, professional websites that work well on phones, tablets and computers. Before I start, I ask about your business, your customers and what you want the website to do, so the design has a purpose and is not just decoration.',
      },
      {
        q: 'I already have a website. Can you improve it instead of starting again?',
        a: 'Yes. Often a website does not need to be rebuilt. It may only need clearer wording, better structure, faster pages or a working contact form. I can review it first and tell you honestly whether a refresh or a full redesign makes more sense.',
      },
      {
        q: 'What does website maintenance include?',
        a: 'Maintenance means looking after your website after it goes live. This can include updating content, checking that forms and links work, keeping things running quickly, fixing small problems and making sure nothing important breaks over time.',
      },
      {
        q: 'My website has an error or something stopped working. Can you fix it?',
        a: 'Yes. I troubleshoot problems such as broken forms, pages that will not load, layout issues on mobile, missing images and settings that were changed by mistake. Tell me what is happening through the quote form, and include screenshots if you can.',
      },
      {
        q: 'I built my website with an AI website builder. Can you still help?',
        a: 'Yes. AI website builders make it quicker to create a website, but they can leave behind weak SEO, unclear wording, broken forms or settings that need a human to check. I can review what was built and fix or improve it.',
      },
      {
        q: 'Do you work with Squarespace and other website platforms?',
        a: 'Yes. I have spent four to five years working with Squarespace and other CMS platforms, and I am a member of the Squarespace Circle community. A CMS (content management system) is simply a tool that lets you edit your website without writing code. If you use a different platform, tell me which one and I will let you know how I can help.',
      },
    ],
  },
  {
    id: 'visibility',
    title: 'SEO & getting found',
    items: [
      {
        q: 'What is SEO, in simple words?',
        a: 'SEO stands for Search Engine Optimization. It means making your website easier for Google and other search engines to understand, so they are more likely to show it to people searching for what you offer.',
      },
      {
        q: 'Can you guarantee my website will be first on Google?',
        a: 'No, and nobody honestly can. Google decides its own rankings. What I can do is fix the things that hold your website back, improve your pages and help you build a stronger online presence over time.',
      },
      {
        q: 'What is a Google Business Profile and do I need one?',
        a: 'It is the free business listing that appears on Google Search and Google Maps, showing your address, hours, photos and reviews. If customers visit you or you serve a local area, it is one of the most useful free tools you can have. I can set it up or improve an existing one.',
      },
    ],
  },
  {
    id: 'marketing',
    title: 'Social media & email',
    items: [
      {
        q: 'Can you manage my social media accounts?',
        a: 'Yes. I can set up your accounts, create a consistent look for your brand, plan your content and manage posting. We agree on the platforms, how often to post and what your goals are before anything goes live.',
      },
      {
        q: 'Do you run Facebook and Instagram adverts?',
        a: 'Yes. I plan and run Meta adverts (Meta owns Facebook and Instagram). We agree on a goal and a budget first. The advert budget is paid directly to Meta and is separate from my fee.',
      },
      {
        q: 'Can you help me with email marketing and newsletters?',
        a: 'Yes. I can organise your email list, design branded templates, write campaigns and newsletters, and set up automatic emails such as welcome messages for new subscribers.',
      },
    ],
  },
  {
    id: 'systems',
    title: 'CRM, automation & AI',
    items: [
      {
        q: 'What is HubSpot CRM and why would my business need it?',
        a: 'A CRM is like a smart address book for your business. HubSpot CRM keeps all your contacts, conversations and deals in one place, so you always know who to follow up with. It is helpful once enquiries start coming from several places and become hard to track.',
      },
      {
        q: 'What do you mean by automation?',
        a: 'Automation means setting up simple tasks to happen by themselves. For example, when someone fills in your website form, they can get a thank-you email, their details can be saved in HubSpot, and you can get a reminder to call them, all without you doing it by hand.',
      },
      {
        q: 'Can you add an AI chatbot to my website?',
        a: 'Yes. I can add a chat assistant that answers common questions using your own business information, collects visitor details and passes important enquiries to you. It supports your customer service; it does not replace real human help.',
      },
    ],
  },
  {
    id: 'bookings',
    title: 'Bookings & payments',
    items: [
      {
        q: 'Can you set up online booking for my business?',
        a: 'Yes. I can set up an online calendar where customers choose a time that works for them, with automatic confirmations and reminders to reduce missed appointments.',
      },
      {
        q: 'Can customers pay online through my website?',
        a: 'Yes. I can add payment links, deposit collection or a checkout using trusted payment providers. The right option depends on your country, your platform and how you prefer to get paid.',
      },
    ],
  },
  {
    id: 'working-together',
    title: 'Pricing & working together',
    items: [
      {
        q: 'How much do your services cost?',
        a: 'Every business needs something different, so I do not use one fixed price for everyone. After you fill in the quote form, I review your request and send you a clear quote that explains what is included.',
      },
      {
        q: 'Do you offer custom packages?',
        a: 'Yes. Many businesses need a mix of services, such as a website refresh, SEO and HubSpot CRM setup. You can request a custom offer and I will put together a package that fits what you need.',
      },
      {
        q: 'Do you work with international clients?',
        a: 'Yes. I work remotely, so I can support businesses in different countries. We can communicate by email, WhatsApp or video calls and agree on times that suit both of us.',
      },
      {
        q: 'How long does a project take?',
        a: 'It depends on the size of the project. A small fix may take a few days, while a full website or a CRM setup may take a few weeks. I will give you an estimated timeline with your quote.',
      },
      {
        q: 'Can I hire you through Fiverr or Upwork?',
        a: 'Yes. I also work with clients through Fiverr and Upwork. If you prefer to use one of those platforms, mention it in your quote request.',
      },
      {
        q: 'How do I get started?',
        a: 'Fill in the “Get a Quote” form. Tell me what you need, what problem you are facing and what you want to achieve. I will review it and get back to you with next steps. If you are not sure what you need, choose “Custom project” and describe your situation in your own words.',
      },
    ],
  },
]
