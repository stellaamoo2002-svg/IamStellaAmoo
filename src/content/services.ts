import type { LucideIcon } from 'lucide-react'
import {
  Bot,
  CalendarCheck,
  ChartLine,
  HeartHandshake,
  Mail,
  Megaphone,
  MonitorSmartphone,
  MousePointerClick,
  Search,
  Workflow,
} from 'lucide-react'

/**
 * SERVICES
 * --------
 * Every service category shown on the Services page, the home page preview
 * and the quote form. To add or edit a service, change this list.
 * The `id` is used in links such as /get-a-quote?service=seo, so keep it short.
 */

export type Service = {
  id: string
  title: string
  /** Short name used in the quote form checkboxes. */
  shortTitle: string
  icon: LucideIcon
  /** One-line summary for cards. */
  summary: string
  /** A simple explanation of what this service is. */
  explanation: string
  /** The problem it solves, in plain words. */
  problem: string
  /** What the client actually receives. */
  receives: string[]
  /** Everything included in this category. */
  includes: string[]
  /** Optional: a plain-English note explaining a technical term. */
  jargon?: { term: string; meaning: string }
}

export const services: Service[] = [
  {
    id: 'website-design',
    title: 'Website Design & Maintenance',
    shortTitle: 'Website design & maintenance',
    icon: MonitorSmartphone,
    summary: 'A clear, professional website that works on every phone and computer, and stays working.',
    explanation:
      'I design new websites, refresh old ones, and look after them once they are live. That means fixing problems, keeping things fast, and making sure buttons, forms and pages do what they should.',
    problem:
      'Many websites look fine on the outside but load slowly, break on phones, have forms that quietly stop working, or confuse visitors. Others were built once and never touched again.',
    receives: [
      'A website that is easy to read and use on any device',
      'Pages that clearly explain what you do and how to contact you',
      'A written list of anything I fix or change',
      'Simple guidance on how to update your own content',
    ],
    includes: [
      'Website design and development',
      'Website redesign',
      'Website maintenance',
      'Website troubleshooting',
      'Website functionality',
      'Website speed optimization',
      'Website reviews and audits',
    ],
    jargon: {
      term: 'Website audit',
      meaning: 'A careful check-up of your website, like a health check, to find what is broken, slow or confusing.',
    },
  },
  {
    id: 'seo',
    title: 'SEO & Online Visibility',
    shortTitle: 'SEO & online visibility',
    icon: Search,
    summary: 'Help the right people find your business when they search on Google and AI tools.',
    explanation:
      'SEO means making your website easier for search engines like Google to understand, so they can show it to people who are looking for what you offer. I look at the words people search for, then improve your pages to match.',
    problem:
      'A website that does not show up in search results is like a shop on a street nobody walks down. Good businesses often stay invisible simply because their website is not set up to be found.',
    receives: [
      'A list of the search words that matter for your business',
      'An SEO check-up report written in plain English',
      'Improved page titles, descriptions, headings and content',
      'A set-up or cleaned-up Google Business Profile, if you need one',
    ],
    includes: [
      'Keyword research',
      'SEO audits',
      'On-page SEO',
      'Advanced SEO',
      'Local SEO',
      'Google Business Profile setup and optimization',
      'Generative Engine Optimization (GEO)',
    ],
    jargon: {
      term: 'GEO (Generative Engine Optimization)',
      meaning:
        'Many people now ask AI tools like ChatGPT or Google’s AI answers for recommendations. GEO means making your business information clear enough for those tools to understand and mention.',
    },
  },
  {
    id: 'social-media',
    title: 'Social Media Marketing & Management',
    shortTitle: 'Social media marketing',
    icon: Megaphone,
    summary: 'Consistent, well-planned social media that looks like your brand and points people to you.',
    explanation:
      'I help you set up and look after your business pages on Facebook, Instagram and other platforms. That includes planning what to post, keeping your brand looking consistent, and running paid adverts on Meta (Facebook and Instagram).',
    problem:
      'Posting “when there is time” usually means posting rarely. Pages look unfinished, adverts are boosted without a plan, and followers do not turn into enquiries.',
    receives: [
      'Business pages that are set up properly and look professional',
      'A simple content plan so you know what to post and when',
      'Advert campaigns with a clear goal and a set budget',
      'Easy-to-read updates on what is working',
    ],
    includes: [
      'Social media account setup',
      'Social media branding',
      'Content planning',
      'Social media management',
      'Facebook marketing',
      'Instagram marketing',
      'Meta advertising',
      'Social media campaigns',
      'Business and portfolio promotion',
    ],
  },
  {
    id: 'lead-generation',
    title: 'Lead Generation & Conversion',
    shortTitle: 'Lead generation & landing pages',
    icon: MousePointerClick,
    summary: 'Turn more website visitors into people who actually contact you.',
    explanation:
      'A “lead” is someone who is interested in your business and shares their contact details. I build focused landing pages and easy forms that make it simple for visitors to take the next step.',
    problem:
      'Lots of websites get visitors who look around and leave. There is no clear next step, the contact form is long or hidden, or there is no good reason to get in touch today.',
    receives: [
      'A focused landing page for a service, offer or campaign',
      'Short, clear enquiry forms that are easy to fill in',
      'A free resource (a “lead magnet”) idea and setup, if it fits',
      'A conversion check-up with practical changes to make',
    ],
    includes: [
      'Lead generation',
      'Landing pages',
      'Lead capture forms',
      'Enquiry form optimization',
      'Lead magnets',
      'Conversion audits',
      'Campaign landing pages',
    ],
    jargon: {
      term: 'Landing page',
      meaning: 'A single web page made for one purpose, such as booking a call or claiming an offer, with nothing to distract the visitor.',
    },
  },
  {
    id: 'hubspot-crm',
    title: 'HubSpot CRM & Automation',
    shortTitle: 'HubSpot CRM & automation',
    icon: Workflow,
    summary: 'Keep every enquiry and customer organised in one place with HubSpot.',
    explanation:
      'A CRM is like a smart address book for your business. It keeps every contact, conversation and sale in one place. I set up HubSpot CRM so enquiries from your website go straight in, and simple automations remind you to follow up.',
    problem:
      'Enquiries are spread across emails, WhatsApp chats and notebooks. People get forgotten, nobody knows which deals are close to closing, and follow-ups happen late or not at all.',
    receives: [
      'A HubSpot CRM account set up for how your business works',
      'Your website forms connected directly to HubSpot',
      'A simple sales pipeline so you can see every deal at a glance',
      'Automatic alerts and follow-up steps for new leads',
    ],
    includes: [
      'HubSpot CRM setup',
      'Contact management',
      'Sales pipeline configuration',
      'Deal tracking',
      'Form-to-CRM integration',
      'Automated notifications',
      'Lead follow-up workflows',
    ],
    jargon: {
      term: 'Sales pipeline',
      meaning: 'A simple board that shows each potential customer and how close they are to buying, from “new enquiry” to “won”.',
    },
  },
  {
    id: 'email-marketing',
    title: 'Email Marketing',
    shortTitle: 'Email marketing',
    icon: Mail,
    summary: 'Stay in touch with customers through emails they actually want to open.',
    explanation:
      'Email is still one of the most direct ways to talk to your customers. I help you collect email addresses properly, write and design campaigns and newsletters, and set up emails that send automatically at the right time.',
    problem:
      'Many businesses collect emails but never use them, or send random messages with no plan. Customers who were interested slowly forget about you.',
    receives: [
      'A tidy, well-organised email list',
      'Branded email templates for campaigns and newsletters',
      'A welcome email series for new subscribers',
      'Automatic follow-up emails that save you time',
    ],
    includes: [
      'Email campaigns',
      'Newsletters',
      'Email list management',
      'Welcome sequences',
      'Automated follow-ups',
      'Customer re-engagement',
    ],
  },
  {
    id: 'ai-chatbots',
    title: 'AI Chatbots & Website Assistants',
    shortTitle: 'AI chatbots & website assistants',
    icon: Bot,
    summary: 'A helpful assistant on your website that answers common questions, day and night.',
    explanation:
      'A chatbot is a small chat window on your website that can answer questions automatically. I set up AI assistants that answer common questions, collect visitor details and send the right enquiries to the right person.',
    problem:
      'Customers often ask the same questions again and again, sometimes late at night or on weekends. If nobody answers quickly, they may go somewhere else.',
    receives: [
      'A chatbot added to your website and trained on your business information',
      'Ready answers to your most common questions',
      'Questions that help you understand what each visitor needs',
      'Enquiries passed to your email or CRM so you can follow up',
    ],
    includes: [
      'Website chatbot integration',
      'AI customer assistants',
      'FAQ automation',
      'Lead qualification',
      'Customer enquiry routing',
    ],
    jargon: {
      term: 'Lead qualification',
      meaning: 'Asking a few simple questions to find out whether a visitor is a good fit, so you spend time on the right enquiries.',
    },
  },
  {
    id: 'booking-payments',
    title: 'Booking & Payment Systems',
    shortTitle: 'Booking & payment systems',
    icon: CalendarCheck,
    summary: 'Let customers book appointments and pay online without the back-and-forth.',
    explanation:
      'I set up online booking so customers can pick a time that suits them, get reminders, and pay a deposit or full amount online through trusted payment providers.',
    problem:
      'Arranging appointments by message takes time, people forget to show up, and chasing payments is uncomfortable. All of this costs you hours every week.',
    receives: [
      'An online booking calendar connected to your website',
      'Automatic booking confirmations and reminders',
      'Payment links or a checkout for deposits and full payments',
      'A simple guide on how to manage bookings yourself',
    ],
    includes: [
      'Appointment scheduling',
      'Booking workflows',
      'Booking reminders',
      'Payment links',
      'Deposit collection',
      'Checkout integration',
    ],
  },
  {
    id: 'analytics',
    title: 'Analytics & Tracking',
    shortTitle: 'Analytics & tracking',
    icon: ChartLine,
    summary: 'Know how many people visit your website, where they come from and what they do.',
    explanation:
      'Analytics tools count and describe your website visitors. I set up Google Analytics 4 and Google Search Console, track important actions like form submissions, and turn the numbers into simple reports.',
    problem:
      'Without tracking, you are guessing. You cannot tell which posts, adverts or pages bring customers, so it is hard to decide where to spend your time and money.',
    receives: [
      'Google Analytics 4 and Google Search Console set up correctly',
      'Tracking for key actions, such as enquiries and bookings',
      'Regular checks on your website’s health and speed',
      'Plain-English reports that explain what the numbers mean',
    ],
    includes: [
      'Google Analytics 4',
      'Google Search Console',
      'Conversion tracking',
      'Website performance monitoring',
      'Marketing reports',
    ],
    jargon: {
      term: 'Conversion tracking',
      meaning: 'Counting the moments that matter, such as when someone sends an enquiry, books a call or buys something.',
    },
  },
  {
    id: 'retention-reputation',
    title: 'Customer Retention & Reputation',
    shortTitle: 'Customer retention & reviews',
    icon: HeartHandshake,
    summary: 'Keep customers coming back and make it easy for happy ones to leave a review.',
    explanation:
      'Getting a new customer is hard work, so it makes sense to look after the ones you already have. I set up simple systems that ask for reviews, remind past customers about you and encourage referrals.',
    problem:
      'Happy customers rarely leave reviews unless they are asked. Past customers drift away, and word-of-mouth happens by chance instead of by design.',
    receives: [
      'An easy way to ask customers for Google reviews',
      'A plan for replying to reviews professionally',
      'A simple referral system that rewards recommendations',
      'Follow-up messages that bring past customers back',
    ],
    includes: [
      'Customer re-engagement',
      'Review request systems',
      'Google review management',
      'Referral systems',
      'Customer follow-up automation',
    ],
  },
]

export function getService(id: string | undefined) {
  return services.find((s) => s.id === id)
}

/** Extra option on the quote form for custom projects. */
export const CUSTOM_PROJECT_ID = 'custom'
export const CUSTOM_PROJECT_LABEL = 'Custom project (not sure yet)'
