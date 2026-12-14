// Case study content. Each entry is shown at /work/<slug> by CaseStudy.tsx.
//
// HOW TO EDIT
// - The key and `slug` must match (the key is what the URL uses).
// - `image` is optional. Put the screenshot in the `public` folder and use its
//   file name, for example "/weblaunch.jpg". With no image, a simple empty
//   browser window is drawn instead.
// - Only add numbers to `results` when you have real ones.

export type CaseStudy = {
  slug: string;
  name: string;
  tagline: string;
  seoDescription: string;
  type: string;
  category: string;
  year: string;
  role: string;
  status: string;
  liveUrl: string;
  image?: string;
  overview: { heading: string; paragraphs: string[] };
  challenge: {
    heading: string;
    paragraphs: string[];
    considerations: string[];
  };
  approach: {
    heading: string;
    paragraphs: string[];
    path: { title: string; text: string }[];
  };
  features: { title: string; text: string }[];
  tech: {
    core: string[];
    integrations: { name: string; purpose: string }[];
    deployment: string;
  };
  decisions: { title: string; text: string }[];
  results: { heading: string; paragraphs: string[]; outcomes: string[] };
  takeaways: { heading: string; paragraphs: string[] };
};

export const CASE_STUDIES: Record<string, CaseStudy> = {
  weblaunch: {
    slug: "weblaunch",
    name: "WebLaunch",
    tagline:
      "Building a focused digital experience to turn business interest into client enquiries.",
    seoDescription:
      "A case study of WebLaunch, a conversion-focused landing page I designed and built to promote website design and development services and turn interest into client enquiries.",
    type: "Self-initiated project",
    category: "Business website and conversion-focused landing page",
    year: "2026",
    role: "Product planning, UI implementation and frontend development",
    status: "Live",
    liveUrl: "https://damilola-landing.vercel.app/",
    overview: {
      heading: "One service, one audience, one clear next step.",
      paragraphs: [
        "WebLaunch is a marketing landing page I designed and developed to promote professional website design and development services to business owners, founders and service-based brands.",
        "The idea was a dedicated place where potential clients could understand the value of the service, explore the available package, review previous projects and make an enquiry through a straightforward process.",
        "Rather than sending potential clients to a general developer portfolio, I wanted an experience built around a specific service and a clear business objective: generating qualified project enquiries.",
      ],
    },
    challenge: {
      heading: "Social media brings visibility, not structure.",
      paragraphs: [
        "Many businesses depend heavily on social media to talk to customers, show their services and attract buyers. Social platforms help with visibility, but they don’t always give the structure, flexibility and control that a dedicated website can.",
        "I needed a marketing platform that explained my website development services clearly and answered the questions a potential client might have before committing to a project.",
      ],
      considerations: [
        "Communicating the value of a professional business website.",
        "Presenting the service package and pricing transparently.",
        "Establishing credibility through previous projects.",
        "Making the enquiry process simple and accessible.",
        "Giving visitors from social media and paid advertising a dedicated place to land.",
      ],
    },
    approach: {
      heading: "Structured around how a client decides.",
      paragraphs: [
        "I approached WebLaunch as a business marketing solution rather than another website exercise. The page follows the decision-making process of a potential client, and I focused on making the service understandable, presenting the offer clearly and removing unnecessary friction between discovering the service and making an enquiry.",
        "I also considered mobile usability and advertising traffic from the start, so the experience could support visitors arriving from different channels.",
      ],
      path: [
        {
          title: "The service",
          text: "What is on offer, who it is for, and why a professional website matters.",
        },
        {
          title: "The package",
          text: "What’s included, what it costs and what to expect on delivery.",
        },
        {
          title: "Previous work",
          text: "Practical examples of what I can build, so the offer is easier to trust.",
        },
        {
          title: "Getting started",
          text: "The stages from first enquiry to delivery, and two ways to begin.",
        },
      ],
    },
    features: [
      {
        title: "Service and offer",
        text: "A dedicated section explains the service, its intended audience, the package inclusions, pricing and delivery expectations.",
      },
      {
        title: "Project showcase",
        text: "Previous projects give visitors practical examples of my development capabilities and the kinds of solutions I can deliver.",
      },
      {
        title: "Development process",
        text: "The page sets out the stages of working together, so potential clients know what to expect from the first enquiry to project delivery.",
      },
      {
        title: "Enquiry options",
        text: "Visitors can use the integrated contact form, or start a conversation directly through WhatsApp.",
      },
      {
        title: "Responsive experience",
        text: "The interface adapts across desktop, tablet and mobile, with particular attention to visitors browsing on their phones.",
      },
      {
        title: "Analytics and ad tracking",
        text: "Google Analytics 4 and Meta Pixel provide a foundation for monitoring site activity and measuring relevant interactions.",
      },
    ],
    tech: {
      core: ["Next.js 16.5.1", "TypeScript", "Tailwind CSS", "Vercel"],
      integrations: [
        { name: "Google Analytics 4", purpose: "Website analytics." },
        { name: "Meta Pixel", purpose: "Advertising event tracking." },
        { name: "Formspree", purpose: "Contact form submissions." },
        { name: "WhatsApp", purpose: "Direct enquiries." },
      ],
      deployment:
        "The application is deployed on Vercel, which gives the landing page a production environment.",
    },
    decisions: [
      {
        title: "Design around one conversion goal",
        text: "Unlike a conventional portfolio, WebLaunch needed visitors to take a particular action. So the service offer, pricing and enquiry options come first throughout.",
      },
      {
        title: "Put mobile usability first",
        text: "The page was meant to receive traffic from social media and advertising, so I made sure it stays accessible and easy to move through on smaller screens.",
      },
      {
        title: "Add analytics early",
        text: "I built in Google Analytics 4 and Meta Pixel from the start, to understand visitor behaviour and evaluate future campaigns.",
      },
      {
        title: "Give visitors two ways to enquire",
        text: "A contact form and WhatsApp sit side by side, so people can choose whichever feels easier.",
      },
    ],
    results: {
      heading: "A marketing platform, not a static brochure.",
      paragraphs: [
        "WebLaunch gave me a dedicated marketing platform for my website development services. It brings service positioning, frontend development, enquiry functionality, deployment and marketing analytics together in one application.",
      ],
      outcomes: [
        "A dedicated home for the service, separate from my general portfolio.",
        "Enquiry options that work from the form or from WhatsApp.",
        "A foundation for targeted advertising campaigns and for monitoring how prospective clients interact with the offer.",
      ],
    },
    takeaways: {
      heading: "A website has to serve the business behind it.",
      paragraphs: [
        "Working on WebLaunch reinforced how important it is to understand the business objective behind a development project. A site can be technically sound and good to look at, but how well it works also depends on how its structure, content and functionality support the people it’s for.",
        "The project let me bring together frontend engineering, user experience, business thinking and marketing integrations in one practical application, and it sharpened my understanding of how development decisions contribute to a wider business goal.",
      ],
    },
  },
};
