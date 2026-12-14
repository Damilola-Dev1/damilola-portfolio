// Case study content. Each entry is shown at /work/<slug> by CaseStudy.tsx.
//
// HOW TO EDIT
// - The key and `slug` must match (the key is what the URL uses).
// - `status` and `community` are optional. With none, that detail is hidden.
// - `liveLabel` is optional. The link is named "Live site" unless you set it,
//   for example "Deployment" for a site you have not checked as a public demo.
// - `liveUrl` is optional. With no liveUrl, the live site link and the Visit
//   button are hidden.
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
  status?: string;
  community?: string;
  liveUrl?: string;
  liveLabel?: string;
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
      "A professionally designed website developed to establish a stronger online presence for a photography and videography brand, showcase its creative work and make it easier for prospective clients to explore its services.",
    seoDescription:
      "A case study of Rophen Visuals, a completed client project: an editorial photography and videography website built with React, TypeScript, Tailwind CSS and Framer Motion to present creative work, services and client enquiries.",
    type: "Client project",
    category: "Photography & Videography Website",
    role: "Designer & Developer",
    status: "Completed",
    liveUrl: "https://rophen-visuals.vercel.app/",
    textOnly: true,
    numbered: true,
    headings: {
      technical: "Technical Implementation",
      stack: "Technology and Purpose",
      techIntro:
        "The website was developed using React and TypeScript, styled with Tailwind CSS and enhanced with Framer Motion.",
      features: "Core Functionality",
      decisions: "Design & Engineering Decisions",
    },
    challenge: {
      heading: "The Problem",
      paragraphs: [
        "For a photography and videography business, the presentation of creative work plays an important role in how potential clients perceive the brand.",
        "While social media provides a platform for sharing individual projects, it doesn't always offer the structure needed to present a complete portfolio, communicate services clearly and provide a consistent brand experience.",
        "Rophen Visuals needed a dedicated digital platform that could bring its creative work, services and brand identity together while giving individuals and businesses a more direct way to explore the brand and make enquiries.",
      ],
    },
    approach: {
      heading: "The Solution",
      paragraphs: [
        "I designed and developed a dedicated website that positions Rophen Visuals as a professional creative brand.",
        "The website takes an editorial visual approach, placing creative content at the centre of the experience. Typography, spacing, colour and animation work together to establish a distinctive presentation while keeping the experience easy to navigate.",
        "The platform connects three important aspects of the business: showcasing creative work, communicating available services and providing a clear pathway for prospective clients to initiate contact.",
      ],
    },
    features: [
      {
        title: "Creative Portfolio",
        text: "Provides a dedicated space for presenting photography and videography projects, allowing visitors to explore the brand's creative output in an organised environment.",
      },
      {
        title: "Service Presentation",
        text: "Communicates the services offered by the business, helping prospective clients understand its creative offerings.",
      },
      {
        title: "Brand Identity",
        text: "Establishes a consistent visual language through typography, colour, spacing and layout.",
      },
      {
        title: "Client Enquiries",
        text: "Provides a contact pathway for individuals and businesses interested in discussing projects or booking creative services.",
      },
      {
        title: "Responsive Experience",
        text: "Adapts the website across desktop and mobile devices, keeping the portfolio and services accessible on different screen sizes.",
      },
      {
        title: "Motion and Interaction",
        text: "Uses animation and transitions to add movement, improve interaction feedback and create a more engaging browsing experience.",
      },
    ],
    tech: {
      integrations: [
        {
          name: "React",
          purpose: "Component-based interface development",
        },
        {
          name: "TypeScript",
          purpose: "Type safety and maintainable code",
        },
        {
          name: "Tailwind CSS",
          purpose: "Styling, layout and responsive behaviour",
        },
        {
          name: "Framer Motion",
          purpose: "Interface animation and transitions",
        },
      ],
    },
    decisions: [
      {
        title: "Editorial visual direction",
        text: "I approached the website with an editorial design direction rather than relying on a conventional photography portfolio template.\n\nThe combination of charcoal, ivory, bronze and stone tones creates a restrained visual identity suited to the brand. Typography, spacing and layout were considered together to establish hierarchy and give the creative content room to stand out.",
      },
      {
        title: "Making creative work the focus",
        text: "The portfolio experience was designed to give photography and videography the attention they deserve. Rather than overwhelming visitors with competing interface elements, the visual presentation supports the work and makes exploration feel more natural.",
      },
      {
        title: "Purposeful motion and transitions",
        text: "I incorporated Framer Motion to introduce movement into the interface. Animations help create visual continuity between sections, add feedback to interactions and make the browsing experience feel more considered. Motion complements the presentation rather than competing with the creative work.",
      },
      {
        title: "Balancing presentation with usability",
        text: "A visually strong website still needs to communicate information clearly. I balanced the editorial design with accessible service information, intuitive navigation and a clear enquiry pathway, helping visitors move from discovering the brand to considering its services.",
      },
      {
        title: "Responsive development",
        text: "The website was developed to maintain its visual direction and usability across different screen sizes. This was important for a creative portfolio where the quality of presentation needs to remain consistent regardless of the device being used.",
      },
    ],
    results: {
      heading: "Project Outcome",
      paragraphs: [
        "The completed website gives Rophen Visuals a dedicated digital presence that brings its creative portfolio, service information and client enquiry experience together.",
        "Beyond providing a place to display creative work, it gives the business a more cohesive way to present its identity, communicate its services and reach individuals and organisations considering its photography and videography offerings.",
        "The result is a functional digital platform that combines visual storytelling, brand presentation and practical business communication.",
      ],
      outcomes: [],
    },
    takeaways: {
      heading: "My Contribution",
      paragraphs: [
        "I handled the website's design and frontend development, translating the brand's creative direction into a complete digital experience.",
        "My contribution covered visual direction, interface structure, responsive implementation, reusable frontend components and animation.",
        "The project allowed me to combine frontend engineering with visual design judgement, particularly in building an experience where presentation is just as important as usability.",
      ],
    },
  },
  "cedar-school-admin": {
    slug: "cedar-school-admin",
    name: "Cedar School Admin",
    tagline:
      "A school management application built to centralise administrative and academic activities for a private school.",
    seoDescription:
      "A case study of Cedar School Admin, a completed client project: a school management application built with React, TypeScript, Firebase and Tailwind CSS, with role-based access for administrators, staff, teachers, parents and students.",
    type: "Client project",
    category: "School Management Application",
    role: "Designer & Developer",
    status: "Completed and handed over",
    liveUrl: "https://cedars-school-admin.vercel.app/",
    textOnly: true,
    numbered: true,
    headings: {
      technical: "Technical Implementation",
      stack: "Technology and Purpose",
      techIntro:
        "The application was built with React and TypeScript, using Firebase for backend services and Tailwind CSS for the interface.",
      features: "Core Functionality",
      decisions: "Engineering Decisions",
    },
    challenge: {
      heading: "The Problem",
      paragraphs: [
        "Managing a school involves several connected responsibilities, including student records, fee tracking, attendance, assignments and academic results.",
        "When these activities are handled across separate processes, keeping information organised and accessible becomes more difficult.",
        "The school needed a centralised system that could support these workflows while providing different levels of access for administrators, staff, teachers, parents and students.",
      ],
    },
    approach: {
      heading: "The Solution",
      paragraphs: [
        "I designed and developed a school management application that brings essential administrative and academic workflows into one platform.",
        "The application provides a central dashboard for school management and supports five user roles: administrators, staff, teachers, parents and students.",
        "Each role has access to relevant application features, allowing different users to interact with the system according to their responsibilities.",
      ],
    },
    features: [
      {
        title: "Student Management",
        text: "Organises student records and related information.",
      },
      {
        title: "Fee Management",
        text: "Supports fee records and payment tracking.",
      },
      {
        title: "Attendance Management",
        text: "Records attendance and helps identify absent students.",
      },
      {
        title: "Assignment Management",
        text: "Supports the management of academic assignments.",
      },
      {
        title: "Academic Results",
        text: "Provides functionality for managing student results and report cards.",
      },
      {
        title: "Multi-role Access",
        text: "Supports administrators, staff, teachers, parents and students through role-based access.",
      },
    ],
    tech: {
      integrations: [
        {
          name: "React",
          purpose: "Component-based interface development",
        },
        {
          name: "TypeScript",
          purpose: "Type safety and maintainable code",
        },
        {
          name: "Firebase Authentication",
          purpose: "User authentication",
        },
        {
          name: "Cloud Firestore",
          purpose: "Application data storage and management",
        },
        { name: "Firebase Storage", purpose: "File storage" },
        {
          name: "Tailwind CSS",
          purpose: "Styling and responsive layouts",
        },
      ],
    },
    decisions: [
      {
        title: "Role-based access control",
        text: "The application supports five distinct user roles: administrators, staff, teachers, parents and students. Access is organised around user responsibilities, helping ensure that different users interact with the relevant parts of the system.",
      },
      {
        title: "Centralised data management",
        text: "Firebase provides the backend foundation for managing student, academic and administrative information within one application, rather than treating each workflow as an isolated feature.",
      },
      {
        title: "Workflow-focused interface",
        text: "The interface is organised around practical school activities, bringing key administrative and academic functions into a shared environment.",
      },
      {
        title: "Structured application development",
        text: "Using React and TypeScript allowed me to organise the application into reusable components while maintaining clearer data structures and more predictable application code.",
      },
    ],
    results: {
      heading: "Project Outcome",
      paragraphs: [
        "The completed application was handed over to the client as a central platform for managing important school administration and academic workflows.",
        "It brings student records, fee tracking, attendance, assignments and academic results into one application, with authentication and role-based access supporting the needs of different users.",
        "The result is a functional school management platform designed around the everyday administrative and academic needs of the institution.",
      ],
      outcomes: [],
    },
    takeaways: {
      heading: "My Contribution",
      paragraphs: [
        "I handled the design and development of the application, translating school processes into functional features and connected workflows.",
        "My contribution covered interface development, application structure, Firebase integration, authentication and role-based access.",
        "The project strengthened my experience building data-driven applications that involve multiple user types, connected workflows and structured backend services.",
      ],
    },
  },
  "reformers-community-app": {
    slug: "reformers-community-app",
    name: "Reformers Community App",
    tagline:
      "A web application developed to support the administrative and day-to-day activities of a growing community, bringing member management, attendance, meetings, announcements and assignments into one platform.",
    seoDescription:
      "A case study of the Reformers Community App, a community management application built with React, TypeScript, Firebase and Tailwind CSS to bring member management, attendance, meetings, announcements and assignments into one platform for The Reformers Nation.",
    type: "Community platform",
    category: "Community Management Application",
    role: "Designer & Developer",
    community: "The Reformers Nation",
    liveUrl: "https://reformers-community-app.web.app/",
    liveLabel: "Deployment",
    textOnly: true,
    numbered: true,
    headings: {
      technical: "Technical Implementation",
      stack: "Technology and Purpose",
      techIntro:
        "The application was built with React and TypeScript, using Firebase for backend services and Tailwind CSS for the interface.",
      features: "Core Functionality",
      decisions: "Engineering Decisions",
      closingTitle: "More of my work",
      closing:
        "See what else I’ve built, or get in touch about your own project.",
    },
    challenge: {
      heading: "The Problem",
      paragraphs: [
        "Managing an active community involves more than keeping a list of members. Administrators also need to coordinate meetings, communicate updates, monitor attendance and manage activities that keep members engaged.",
        "When these responsibilities are handled across separate channels and manual processes, keeping information organised and ensuring members have access to relevant updates becomes more difficult.",
        "The Reformers Nation needed a centralised platform that could support its administrative activities while giving members access to relevant community information and resources.",
      ],
    },
    approach: {
      heading: "The Solution",
      paragraphs: [
        "I developed the Reformers Community App as a central platform for managing community operations and member interactions.",
        "The application provides separate administrative and member-facing experiences, allowing administrators to manage community activities while members access relevant information through their own area of the application.",
        "Rather than treating each activity as an isolated feature, the application brings important community workflows together in one system.",
      ],
    },
    features: [
      {
        title: "Member Management",
        text: "Provides administrative tools for managing community membership and member information.",
      },
      {
        title: "Member Approval",
        text: "Supports a membership approval process through an approval link.",
      },
      {
        title: "Attendance Management",
        text: "Allows attendance to be recorded and monitored.",
      },
      {
        title: "Meeting Management",
        text: "Supports the organisation and management of community meetings.",
      },
      {
        title: "Announcements",
        text: "Provides a central place for sharing community updates.",
      },
      {
        title: "Assignments",
        text: "Supports the distribution and management of community assignments.",
      },
      {
        title: "Data Export",
        text: "Provides administrative export functionality for community records.",
      },
      {
        title: "Member-only Access",
        text: "Keeps relevant community information and resources within the member-facing area.",
      },
    ],
    tech: {
      integrations: [
        {
          name: "React",
          purpose: "Component-based interface development",
        },
        {
          name: "TypeScript",
          purpose: "Type safety and maintainable code",
        },
        {
          name: "Firebase Authentication",
          purpose: "User authentication",
        },
        {
          name: "Cloud Firestore",
          purpose: "Application data storage and management",
        },
        { name: "Firebase Storage", purpose: "File storage" },
        {
          name: "Tailwind CSS",
          purpose: "Styling and responsive layouts",
        },
      ],
    },
    decisions: [
      {
        title: "Separate administrative and member experiences",
        text: "The application was structured around two primary experiences: community administration and member access. This distinction helps keep administrative responsibilities separate from the information and functionality members need.",
      },
      {
        title: "Managing connected community workflows",
        text: "Membership, attendance, meetings, announcements and assignments are related parts of community operations. Bringing them into one application provides a more organised way to manage these activities and access their associated information.",
      },
      {
        title: "Controlled access to community information",
        text: "Member-only access helps keep relevant community resources within the appropriate user experience, while administrative functionality supports the management of community records and activities.",
      },
      {
        title: "Centralised data management",
        text: "Firebase provides the backend foundation for handling application data and supporting the different workflows within the platform. This allows the application to manage related community information without relying on disconnected data sources.",
      },
    ],
    results: {
      heading: "Project Outcome",
      paragraphs: [
        "The application provides The Reformers Nation with a central digital platform for managing community activities and member interactions.",
        "It brings membership administration, attendance, meetings, announcements and assignments into one application, reducing the need to manage these activities as completely separate processes.",
        "The result is a purpose-built community management platform that combines administrative functionality with member-facing access.",
      ],
      outcomes: [],
    },
    takeaways: {
      heading: "My Contribution",
      paragraphs: [
        "I handled the design and development of the application, translating the community's operational needs into functional features and connected workflows.",
        "My work covered interface development, application structure, Firebase integration, authentication, member access and the implementation of administrative and member-facing functionality.",
        "The project gave me practical experience building an application around real organisational workflows, where different users need access to different information and functionality.",
      ],
    },
  },
  "pwesh-beauty-hub": {
    slug: "pwesh-beauty-hub",
    name: "Pwesh Beauty Hub",
    tagline:
      "A responsive website for a beauty studio and training centre, bringing its services, training offerings and WhatsApp enquiries together in one organised online presence.",
    seoDescription:
      "A case study of Pwesh Beauty Hub, a client website I designed and developed for a Lagos beauty studio and training centre, built with React, TypeScript, Tailwind CSS, Vite and React Router to present services, training and WhatsApp enquiries.",
    type: "Client project",
    category: "Beauty & Training Studio Website",
    role: "Designer & Frontend Developer",
    status: "Completed",
    liveUrl: "https://pwesh-beauty-hub.netlify.app/",
    textOnly: true,
    numbered: true,
    headings: {
      technical: "Technical Implementation",
      techIntro:
        "The website was built with React, TypeScript, Tailwind CSS, Vite and React Router.",
      features: "Core Functionality",
      decisions: "Design & Technical Decisions",
    },
    overview: {
      heading: "Project Overview",
      paragraphs: [
        "Pwesh Beauty Hub is a beauty studio and training centre based in Ojodu Berger, Lagos. The business offers a range of beauty services, alongside professional training for individuals interested in developing skills in the beauty industry.",
        "I designed and developed a website to give the business a dedicated online presence where potential customers can explore its services, understand its offerings, and make enquiries.",
        "The project focused on presenting the brand professionally while making the experience straightforward, particularly for visitors accessing the website on mobile devices.",
      ],
    },
    challenge: {
      heading: "The Challenge",
      paragraphs: [
        "A beauty business needs more than an online list of services. Potential customers need to understand what is offered, find the information relevant to them, and know how to take the next step.",
        "For Pwesh Beauty Hub, the website needed to bring its different offerings together in one organised experience. It also had to serve two audiences: customers looking for beauty treatments and individuals interested in professional training.",
        "The challenge was to communicate these offerings clearly without making the website difficult to navigate or overwhelming to use on smaller screens.",
      ],
    },
    approach: {
      heading: "The Solution",
      paragraphs: [
        "I developed a responsive business website that brings the studio's services and training offerings together under one digital presence.",
        "The experience was structured to help visitors explore the business, discover available treatments, learn about its training opportunities, and contact the business through WhatsApp.",
        "Rather than treating the website as a simple online brochure, I approached it as a practical customer-facing platform: one that supports brand presentation, service discovery, and customer enquiries.",
      ],
    },
    features: [
      {
        title: "Service Presentation",
        text: "Organised presentation of beauty services, including lashes, brows, nails, tattoo services, piercing, teeth whitening, and braces.",
      },
      {
        title: "Training Information",
        text: "Dedicated presentation of the studio's beauty training offerings.",
      },
      {
        title: "WhatsApp Enquiries",
        text: "Direct contact pathway for visitors who want to ask questions or make enquiries.",
      },
      {
        title: "Responsive Layout",
        text: "Adapted layouts and navigation for desktop, tablet, and mobile screens.",
      },
      {
        title: "Brand Presentation",
        text: "Consistent visual styling to communicate the business's identity and create a cohesive browsing experience.",
      },
    ],
    tech: {
      core: ["React", "TypeScript", "Tailwind CSS", "Vite", "React Router"],
    },
    decisions: [
      {
        title: "Mobile-first usability",
        text: "The mobile experience was a major consideration in the design and development process. Since the website serves customers who may discover the business through social media, important information and enquiry pathways needed to remain accessible on smaller screens.",
      },
      {
        title: "Clear service organisation",
        text: "The business offers several treatments and training opportunities. I organised the content to make these offerings easier to discover and understand, rather than presenting everything as one undifferentiated list.",
      },
      {
        title: "Direct enquiry pathway",
        text: "WhatsApp was integrated as a practical contact option, allowing interested visitors to move from exploring the website to contacting the business without navigating a complicated enquiry process.",
      },
      {
        title: "Performance and implementation",
        text: "The website was built with React, TypeScript, Tailwind CSS, and Vite. I also paid attention to responsive implementation and production performance. The completed website recorded a Lighthouse score of 91 for Performance, with 100 for Accessibility, Best Practices, and SEO in the tested audit.",
      },
    ],
    results: {
      heading: "Project Outcome",
      paragraphs: [
        "Pwesh Beauty Hub now has a dedicated website that brings its beauty services, training offerings, brand presentation, and customer enquiry pathway together.",
        "The business can direct prospective customers to one central destination where they can learn about its offerings and decide how to get in touch. The website also provides a more structured way to present the business beyond individual social media posts.",
      ],
      outcomes: [],
    },
    takeaways: {
      heading: "My Contribution",
      paragraphs: [
        "I handled the website's design and frontend development.",
        "My contribution covered planning the website structure and content presentation, designing and implementing the responsive interface, building reusable components and page layouts, organising the service and training information, integrating WhatsApp for customer enquiries, and testing the experience and preparing the website for deployment.",
      ],
    },
  },
};
