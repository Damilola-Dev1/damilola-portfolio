// Case study content. Each entry is shown at /work/<slug> by CaseStudy.tsx.
//
// HOW TO EDIT
// - The key and `slug` must match (the key is what the URL uses).
// - `image` is optional. Put the screenshot in the `public` folder and use its
//   file name, for example "/weblaunch.jpg". With no image, a simple empty
//   browser window is drawn instead.
// - `headings` is optional. Leave one out and the page uses a general one.
// - `features`, `decisions`, `takeaways`, `approach.path` and
//   `tech.integrations` are optional. Leave one out and that part is hidden.
// - `metrics` and `testimonial` are optional. Only use real numbers, and only
//   quote a client who has said yes.
// - `textOnly` hides the preview picture and shows lists as ruled rows.
// - `numbered` shows 01, 02... beside each section instead of a word.
// - Leave a blank line ("\n\n") inside `text` to start a new paragraph.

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
  textOnly?: boolean;
  numbered?: boolean;
  headings?: {
    categoryLabel?: string;
    stack?: string;
    closingTitle?: string;
    considerations?: string;
    path?: string;
    features?: string;
    techIntro?: string;
    technical?: string;
    decisions?: string;
    closing?: string;
  };
  overview: { heading: string; paragraphs: string[] };
  challenge: {
    heading: string;
    paragraphs: string[];
    considerations: (string | { title: string; text: string })[];
  };
  approach: {
    heading: string;
    paragraphs: string[];
    path?: { title: string; text: string }[];
  };
  features?: { title: string; text: string }[];
  tech: {
    core?: string[];
    integrations?: { name: string; purpose: string }[];
    deployment?: string;
    summary?: string;
  };
  decisions?: { title: string; text: string }[];
  results: { heading: string; paragraphs: string[]; outcomes: string[] };
  metrics?: { value: string; label: string }[];
  testimonial?: { quote: string; name: string; role: string };
  takeaways?: { heading: string; paragraphs: string[] };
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
    image: "/weblaunch.jpg",
    headings: {
      path: "The path a visitor takes",
      features: "What the page does for a visitor.",
      techIntro:
        "A modern frontend stack, chosen for maintainability, responsiveness and performance.",
      decisions: "Four choices that shaped the page.",
      closing: "The page is live. Take a look, then see what else I’ve built.",
    },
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
  "rophen-visuals": {
    slug: "rophen-visuals",
    name: "Rophen Visuals",
    tagline:
      "Giving a creative brand a digital presence that reflects the quality of its work.",
    seoDescription:
      "The project involved designing and developing a dedicated website that would give the brand a professional digital presence, showcase its creative work, communicate its services, and provide a direct pathway for potential clients to make enquiries.",
    type: "Client Project",
    category: "Photography & Videography",
    year: "2026",
    role: "UI Direction & Frontend Development",
    status: "Completed and live",
    liveUrl: "https://rophen-visuals.vercel.app/",
    textOnly: true,
    numbered: true,
    headings: {
      categoryLabel: "Industry",
      features: "Key Features & Functionality",
      technical: "Technical Implementation",
      decisions: "Design & Development Decisions",
      considerations: "The main problems I set out to address were:",
      stack: "Technology Stack",
      techIntro:
        "I developed the frontend using React and TypeScript, with Tailwind CSS handling the styling and Framer Motion supporting the animation and interaction experience.",
      closingTitle: "Explore the Project",
      closing: "Rophen Visuals — Live Website",
    },
    overview: {
      heading: "Project Overview",
      paragraphs: [
        "Rophen Visuals is a photography and videography brand that provides creative visual services to individuals and businesses.",
        "The project involved designing and developing a dedicated website that would give the brand a professional digital presence, showcase its creative work, communicate its services, and provide a direct pathway for potential clients to make enquiries.",
        "The goal was to create more than a conventional portfolio website. I wanted to build a digital experience that reflected the brand’s creative identity while making it easier for prospective clients to discover the business, explore its offerings, and take the next step towards working with the brand.",
        "The result was a dedicated online platform that brings together brand presentation, creative portfolio showcasing, service information, and client enquiries.",
      ],
    },
    challenge: {
      heading: "The Problem",
      paragraphs: [
        "Rophen Visuals needed more than an online gallery. The brand needed a dedicated digital platform that could professionally showcase its photography and videography work, communicate its creative services, and make it easier for potential clients to discover the business and initiate bookings.",
        "Relying primarily on social media for visibility and showcasing creative work can make it difficult to provide a cohesive brand experience and organise business information in one dedicated location.",
        "There was an opportunity to create a more structured digital experience that would allow the brand to present its work and services in a way that reflected its creative identity.",
      ],
      considerations: [
        {
          title: "Brand presentation",
          text: "Establishing a professional digital identity that communicates the brand’s creative direction.",
        },
        {
          title: "Portfolio visibility",
          text: "Providing a dedicated space where visitors can explore the brand’s photography and videography work.",
        },
        {
          title: "Service communication",
          text: "Making the brand’s creative offerings easier for potential clients to understand.",
        },
        {
          title: "Client enquiries",
          text: "Creating a straightforward path for interested individuals and businesses to connect with the brand.",
        },
        {
          title: "User experience",
          text: "Ensuring the website remains accessible, responsive, and easy to navigate across devices.",
        },
      ],
    },
    approach: {
      heading: "My Approach",
      paragraphs: [
        "I approached the project by first considering the nature of the business and the experience the website needed to communicate.",
        "For a photography and videography brand, visual presentation is central to how potential clients perceive the quality and professionalism of the business.",
        "I therefore prioritised an editorial design direction that would allow the brand’s creative identity to come through without making the interface feel unnecessarily complicated.",
        "The visual language was built around a charcoal, ivory, bronze, and stone colour palette. This combination provided a sophisticated and understated foundation for the website.",
        "I paid attention to typography, spacing, content hierarchy, and motion to create a consistent experience throughout the website.",
        "Beyond the visual direction, I also considered the practical needs of the business: visitors needed to discover the services, explore the creative work, and have a clear way to make enquiries.",
      ],
    },
    features: [
      {
        title: "Creative Portfolio Presentation",
        text: "The website provides a dedicated space for showcasing the brand’s photography and videography work.\n\nThe presentation was designed to make the creative content an important part of the visitor experience while maintaining a consistent visual identity.",
      },
      {
        title: "Service Presentation",
        text: "The website communicates the creative services offered by Rophen Visuals, helping potential clients understand the brand’s areas of focus.",
      },
      {
        title: "Distinctive Brand Experience",
        text: "A carefully considered combination of colours, typography, layout, and visual hierarchy gives the website a cohesive identity that reflects the creative nature of the business.",
      },
      {
        title: "Responsive User Experience",
        text: "The interface adapts to different screen sizes, allowing visitors to explore the website across desktop, tablet, and mobile devices.",
      },
      {
        title: "Motion & Interactive Experiences",
        text: "Framer Motion was used to introduce animations and transitions throughout the interface.\n\nThese interactions add visual interest and help create a more engaging browsing experience without taking attention away from the content.",
      },
      {
        title: "Client Enquiry Experience",
        text: "The website provides a pathway for prospective clients to connect with the brand, express interest in its services, and discuss potential bookings.",
      },
    ],
    tech: {
      integrations: [
        {
          name: "React",
          purpose: "Building the user interface through reusable components.",
        },
        {
          name: "TypeScript",
          purpose:
            "Improving code structure, type safety, and maintainability.",
        },
        {
          name: "Tailwind CSS",
          purpose:
            "Implementing the visual design system and responsive layouts.",
        },
        {
          name: "Framer Motion",
          purpose:
            "Creating animations, transitions, and interactive visual experiences.",
        },
      ],
      summary:
        "The implementation focused on building a responsive interface, maintaining consistency across components, and ensuring that the visual experience remained cohesive throughout the website.",
    },
    decisions: [
      {
        title: "An Editorial Visual Direction",
        text: "Rather than relying on a conventional portfolio template, I chose an editorial approach that better suited the identity of a photography and videography business.\n\nThe charcoal, ivory, bronze, and stone palette helped establish a distinct visual atmosphere while keeping the interface restrained and professional.",
      },
      {
        title: "Putting Creative Work at the Centre",
        text: "The website needed to communicate the quality and nature of the brand’s work.\n\nI therefore considered how the layout, visual hierarchy, and content presentation could support the creative portfolio rather than compete with it.",
      },
      {
        title: "Motion with Purpose",
        text: "I incorporated Framer Motion to give the interface a more engaging feel through movement and transitions.\n\nThe intention was to complement the visual experience and make interactions feel considered rather than introduce animation simply for decoration.",
      },
      {
        title: "Responsive Development",
        text: "I considered different screen sizes throughout the development process to ensure visitors could access and navigate the website comfortably regardless of their device.",
      },
      {
        title: "Balancing Presentation with Functionality",
        text: "The website needed to serve both a presentation and business purpose.\n\nWhile the creative identity was important, I also ensured that service information and enquiry pathways remained part of the overall experience.",
      },
    ],
    results: {
      heading: "Project Outcome",
      paragraphs: [
        "The project delivered a dedicated website for Rophen Visuals, providing the brand with a central platform to present its identity, showcase its creative work, communicate its services, and connect with prospective clients.",
        "It brought together visual direction, responsive frontend development, interactive experiences, and business-focused functionality in one cohesive digital product.",
        "The completed website gives the brand a more structured digital presence that can support its visibility and client acquisition efforts.",
      ],
      outcomes: [],
    },
    takeaways: {
      heading: "What I Learned",
      paragraphs: [
        "Working on Rophen Visuals reinforced the importance of understanding the business and creative identity behind a website before making design and development decisions.",
        "It demonstrated that building for a creative business requires more than implementing attractive layouts. The experience needs to support how the brand communicates its work, presents its services, and connects with its intended audience.",
        "The project also strengthened my ability to combine frontend engineering with visual direction, responsive design, and animation to deliver a solution that serves both the brand’s identity and its business objectives.",
      ],
    },
  },
};
