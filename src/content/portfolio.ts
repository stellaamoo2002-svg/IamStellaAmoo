/**
 * WORK & PORTFOLIO
 * ----------------
 * Add, edit or remove projects here. The Portfolio page and the home page
 * preview update automatically.
 *
 * HOW TO ADD A NEW PROJECT
 * 1. Put the screenshot in /public/img/portfolio/ (e.g. my-project.jpg).
 * 2. Copy one of the objects below and change the details.
 * 3. Set `image: '/img/portfolio/my-project.jpg'` and a short `imageAlt`.
 * 4. Set `demo: false` for real client work.
 * 5. Only fill in `results` when the numbers are real and verified.
 *
 * Projects without an `image` show a clean illustrated cover instead.
 */

export const portfolioCategories = [
  'Website Design',
  'Website Redesign',
  'SEO & Website Optimization',
  'Social Media Marketing',
  'HubSpot CRM',
  'Email Marketing',
  'Automation',
  'AI Integration',
] as const

export type PortfolioCategory = (typeof portfolioCategories)[number]

/** Which illustrated cover to show when there is no screenshot. */
export type CoverStyle = 'website' | 'redesign' | 'seo' | 'social' | 'crm' | 'email' | 'automation' | 'ai'

export type Project = {
  slug: string
  title: string
  category: PortfolioCategory
  /** true = a demonstration project, clearly labelled as DEMO PROJECT. */
  demo: boolean
  /** Path to a screenshot in /public, e.g. '/img/portfolio/bakery.jpg'. */
  image?: string
  imageAlt?: string
  cover: CoverStyle
  description: string
  problem: string
  solution: string
  tools: string[]
  /** Only add results that are real and verified. Leave undefined otherwise. */
  results?: string[]
  /** Optional link to the live project. */
  link?: string
}

export const projects: Project[] = [
  {
    slug: 'bakery-website-concept',
    title: 'Neighbourhood Bakery Website',
    category: 'Website Design',
    demo: true,
    cover: 'website',
    description:
      'A warm, simple website concept for a small bakery that wants customers to see the menu, find the shop and place pre-orders.',
    problem:
      'The bakery only had an Instagram page. Customers kept sending messages asking for opening hours, prices and directions.',
    solution:
      'A five-page Squarespace site with a clear menu, a map, opening hours on every page and a short pre-order form that sends orders by email.',
    tools: ['Squarespace', 'Google Maps', 'Squarespace Forms'],
  },
  {
    slug: 'consultancy-redesign-concept',
    title: 'Consultancy Website Redesign',
    category: 'Website Redesign',
    demo: true,
    cover: 'redesign',
    description:
      'A redesign concept for an older consultancy website that looked out of date and was hard to use on phones.',
    problem:
      'Long blocks of text, a confusing menu and a contact page hidden at the bottom of the site. On phones, some buttons were too small to tap.',
    solution:
      'A cleaner layout with shorter sections, a simple menu, a clear “Book a call” button on every page and a mobile-first design.',
    tools: ['Squarespace', 'Figma', 'Google PageSpeed Insights'],
  },
  {
    slug: 'clinic-local-seo-concept',
    title: 'Local SEO for a Physiotherapy Clinic',
    category: 'SEO & Website Optimization',
    demo: true,
    cover: 'seo',
    description:
      'A local SEO plan showing how a clinic could appear more often when people nearby search for help.',
    problem:
      'The clinic’s pages used vague titles, the website was slow on mobile, and its Google Business Profile was missing photos, hours and services.',
    solution:
      'Keyword research for local searches, rewritten page titles and descriptions, compressed images for faster loading, and a fully completed Google Business Profile.',
    tools: ['Google Search Console', 'Google Business Profile', 'Google PageSpeed Insights'],
  },
  {
    slug: 'boutique-social-concept',
    title: 'Fashion Boutique Instagram Plan',
    category: 'Social Media Marketing',
    demo: true,
    cover: 'social',
    description:
      'A one-month content plan and visual style guide for a small fashion boutique on Instagram and Facebook.',
    problem:
      'Posts were random and irregular, photos used different styles, and adverts were “boosted” without a clear goal.',
    solution:
      'A consistent visual style, a simple weekly posting rhythm, ready-to-use caption templates and a small Meta advert campaign aimed at local shoppers.',
    tools: ['Meta Business Suite', 'Canva', 'Meta Ads Manager'],
  },
  {
    slug: 'agency-hubspot-concept',
    title: 'HubSpot CRM Setup for a Service Business',
    category: 'HubSpot CRM',
    demo: true,
    cover: 'crm',
    description:
      'A HubSpot CRM setup showing how a service business can keep every enquiry and deal in one organised place.',
    problem:
      'Leads arrived by email, WhatsApp and the website. Nobody could see which enquiries had been answered or which deals were close to closing.',
    solution:
      'A HubSpot account with clean contact properties, a five-stage sales pipeline, website forms connected directly to the CRM and a task created for every new enquiry.',
    tools: ['HubSpot CRM', 'HubSpot Forms', 'Squarespace'],
  },
  {
    slug: 'coach-email-concept',
    title: 'Welcome Email Series for a Coach',
    category: 'Email Marketing',
    demo: true,
    cover: 'email',
    description:
      'A friendly four-email welcome series for a business coach who wants to build trust with new subscribers.',
    problem:
      'People signed up for the newsletter and then heard nothing for weeks, so they forgot who the coach was.',
    solution:
      'A free checklist to encourage sign-ups, then four short, helpful emails sent over two weeks, ending with a gentle invitation to book a call.',
    tools: ['HubSpot Email', 'Canva'],
  },
  {
    slug: 'salon-booking-automation-concept',
    title: 'Booking & Reminder Automation for a Salon',
    category: 'Automation',
    demo: true,
    cover: 'automation',
    description:
      'An automated booking flow for a beauty salon, from online booking to reminders and a review request after the visit.',
    problem:
      'Bookings were taken by phone and chat, missed appointments were common and very few customers left reviews.',
    solution:
      'Online booking with a deposit, an automatic reminder the day before, and a thank-you message after the visit with a link to leave a Google review.',
    tools: ['Calendly', 'Stripe Payment Links', 'HubSpot Workflows'],
  },
  {
    slug: 'store-ai-assistant-concept',
    title: 'AI Website Assistant for an Online Store',
    category: 'AI Integration',
    demo: true,
    cover: 'ai',
    description:
      'A website chat assistant concept that answers common shopping questions and passes complex ones to a real person.',
    problem:
      'The store owner spent hours every day answering the same questions about delivery, sizes and returns.',
    solution:
      'An AI assistant trained on the store’s FAQ and policies, with clear hand-over to email when a question needs a human, and every conversation saved as a contact in HubSpot.',
    tools: ['AI chatbot platform', 'HubSpot CRM'],
  },
]
