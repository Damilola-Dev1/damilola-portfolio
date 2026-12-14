// Case study content. Each entry is shown at /work/<slug> by CaseStudy.tsx.
//
// HOW TO EDIT
// - The key and `slug` must match (the key is what the URL uses).
// - `image` is optional. Put the screenshot in the `public` folder and use its
//   file name, for example "/weblaunch.jpg". With no image, a simple empty
//   browser window is drawn instead.
// - `headings` is optional. Leave one out and the page uses a general one.
// - `year`, `overview`, `challenge.considerations`, `features`, `decisions`,
//   `takeaways`, `approach.path` and `tech.integrations` are optional.
//   Leave one out and that part is hidden.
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
  year?: string;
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
  overview?: { heading: string; paragraphs: string[] };
  challenge: {
    heading: string;
    paragraphs: string[];
    considerations?: (string | { title: string; text: string })[];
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
      "A conversion-focused landing page built to market my website development services, present my offer and provide potential clients with a clear path to make enquiries.",
    seoDescription:
      "A case study of WebLaunch, a self-initiated landing page I designed and developed to market my website development services, with project examples, Formspree and WhatsApp enquiry options, and Google Analytics 4 and Meta Pixel tracking.",
    type: "Self-initiated",
    category: "Website Development Service Landing Page",
    role: "Designer & Developer",
    status: "Live",
    liveUrl: "https://damilola-landing.vercel.app/",
    textOnly: true,
    numbered: true,
    headings: {
      technical: "Technical Implementation",
      stack: "Technology and Purpose",
      techIntro:
        "Built with Next.js and TypeScript, styled with Tailwind CSS and deployed on Vercel.",
      features: "Core Functionality",
      decisions: "Engineering Decisions",
    },
    challenge: {
      heading: "The Problem",
      paragraphs: [
        "Potential clients need more than a list of services before deciding to work with a developer. They need to understand the offer, see evidence of previous work and know how to get started.",
        "I needed a dedicated platform that could bring these elements together and support traffic coming from social media and advertising campaigns.",
      ],
    },
    approach: {
      heading: "The Solution",
      paragraphs: [
        "I designed and developed WebLaunch as a dedicated landing page for my website development services.",
        "The page combines service information, project examples and clear enquiry options in one experience. Its structure guides visitors from understanding the offer to taking the next step, without requiring them to navigate a general-purpose portfolio.",
      ],
    },
    features: [
      {
        title: "Service Presentation",
        text: "Communicates the website development offer, deliverables and pricing.",
      },
      {
        title: "Project Showcase",
        text: "Presents previous work to give potential clients a better understanding of my capabilities.",
      },
      {
        title: "Enquiry Form",
        text: "Allows visitors to submit project enquiries through Formspree.",
      },
      {
        title: "WhatsApp Integration",
        text: "Provides a direct communication channel for prospective clients.",
      },
      {
        title: "Analytics and Tracking",
        text: "Uses Google Analytics 4 and Meta Pixel to measure website activity and marketing interactions.",
      },
      {
        title: "Responsive Design",
        text: "Adapts the experience across mobile and desktop devices.",
      },
    ],
    tech: {
      integrations: [
        {
          name: "Next.js",
          purpose: "Application framework and page structure",
        },
        {
          name: "TypeScript",
          purpose: "Type safety and maintainable code",
        },
        {
          name: "Tailwind CSS",
          purpose: "Styling and responsive layouts",
        },
        { name: "Formspree", purpose: "Enquiry form processing" },
        { name: "WhatsApp", purpose: "Direct communication" },
        {
          name: "Google Analytics 4",
          purpose: "Website activity measurement",
        },
        {
          name: "Meta Pixel",
          purpose: "Advertising measurement and tracking",
        },
        { name: "Vercel", purpose: "Deployment and hosting" },
      ],
    },
    decisions: [
      {
        title: "Designing around a clear conversion path",
        text: "I structured the page around the decisions a potential client needs to make: understanding the service, assessing previous work and initiating an enquiry. This influenced the content hierarchy and placement of calls to action.",
      },
      {
        title: "Providing multiple enquiry channels",
        text: "I integrated a contact form and WhatsApp rather than forcing every visitor through one communication method. The form supports structured project enquiries, while WhatsApp provides a more direct alternative.",
      },
      {
        title: "Making marketing activity measurable",
        text: "I integrated Google Analytics 4 and Meta Pixel to measure visitor activity and relevant interactions. This creates a foundation for evaluating traffic sources and advertising performance instead of relying entirely on assumptions.",
      },
      {
        title: "Prioritising mobile usability",
        text: "The landing page was built to provide a responsive experience across screen sizes, with particular consideration for visitors arriving through social media and mobile advertising.",
      },
    ],
    results: {
      heading: "Project Outcome",
      paragraphs: [
        "WebLaunch is live and serves as the dedicated marketing destination for my website development services.",
        "The delivered platform brings together the service offer, previous projects, enquiry form, WhatsApp communication and marketing tracking in one place.",
      ],
      outcomes: [],
    },
    takeaways: {
      heading: "My Contribution",
      paragraphs: [
        "I handled the project from planning and visual design through frontend development, third-party integrations and deployment.",
        "Beyond building the interface, I had to consider how the website would communicate a business offer, establish credibility and support the journey from initial interest to project enquiry.",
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
