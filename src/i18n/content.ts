/**
 * Localization-ready copy catalog for the Yillee marketing website.
 * Structured so a complete Greek (`el`) locale dictionary can be added alongside `en`
 * without refactoring components. Per specification, no language selector is rendered
 * until a second locale is fully translated and enabled.
 */

export type SupportedLocale = 'en';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProblemItem {
  index: string;
  title: string;
  problem: string;
  resolution: string;
}

export interface WorkflowStep {
  stepNumber: string;
  title: string;
  description: string;
  studioControlNote: string;
}

export interface SiteContent {
  meta: {
    productName: string;
    creator: string;
    country: string;
    contactEmail: string;
    crmSignInUrl: string;
    supportUrl: string;
    privacyUrl: string;
    termsUrl: string;
    betaNotice: string;
    legalDraftNotice: string;
  };
  nav: {
    skipToContent: string;
    wordmarkAriaLabel: string;
    features: string;
    howItWorks: string;
    clientPortal: string;
    faq: string;
    signIn: string;
    requestEarlyAccess: string;
    openMenu: string;
    closeMenu: string;
    themeLabel: string;
    themeLight: string;
    themeDark: string;
    themeSystem: string;
  };
  hero: {
    betaKicker: string;
    heading: string;
    supportingCopy: string;
    primaryCta: string;
    secondaryCta: string;
    scopeSummaryLabel: string;
    scopePillars: {
      title: string;
      description: string;
    }[];
  };
  coreValue: {
    eyebrow: string;
    heading: string;
    intro: string;
    problems: ProblemItem[];
  };
  features: {
    eyebrow: string;
    heading: string;
    intro: string;
    betaStatement: string;
    sections: {
      clientsAssets: {
        index: string;
        title: string;
        lead: string;
        details: string[];
      };
      quotesProjects: {
        index: string;
        title: string;
        lead: string;
        details: string[];
      };
      servicesRenewals: {
        index: string;
        title: string;
        lead: string;
        operationalNote: string;
        details: string[];
      };
      billingExpenses: {
        index: string;
        title: string;
        lead: string;
        operationalNote: string;
        details: string[];
      };
      supportRequests: {
        index: string;
        title: string;
        lead: string;
        details: string[];
      };
      clientPortal: {
        index: string;
        title: string;
        lead: string;
        details: string[];
      };
    };
  };
  howItWorks: {
    eyebrow: string;
    heading: string;
    intro: string;
    studioControlBannerTitle: string;
    studioControlBannerBody: string;
    steps: WorkflowStep[];
  };
  clientPortalSection: {
    eyebrow: string;
    heading: string;
    intro: string;
    studioSideTitle: string;
    studioSideSubtitle: string;
    studioSideItems: string[];
    portalSideTitle: string;
    portalSideSubtitle: string;
    portalSideItems: string[];
    highlights: {
      title: string;
      description: string;
    }[];
  };
  earlyAccess: {
    eyebrow: string;
    heading: string;
    supportingText: string;
    primaryCta: string;
    mailtoSubject: string;
    mailtoBodyTemplate: string;
    emailClientNotice: string;
    directEmailLabel: string;
    copyEmailButton: string;
    copiedEmailConfirmation: string;
    copyTemplateButton: string;
    copiedTemplateConfirmation: string;
    suggestedFieldsHeading: string;
    suggestedFields: string[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    intro: string;
    expandAll: string;
    collapseAll: string;
    items: FaqItem[];
  };
  footer: {
    builtBy: string;
    countryLine: string;
    navigationHeading: string;
    applicationHeading: string;
    legalHeading: string;
    signIn: string;
    support: string;
    privacyPolicy: string;
    termsOfService: string;
    draftBadge: string;
    contactLabel: string;
    copyright: string;
  };
}

const earlyAccessBodyLines = [
  'Name: ',
  'Studio or company: ',
  'What kind of work do you do? ',
  'What would you like Yillee to help you manage? ',
].join('\n\n');

export const enContent: SiteContent = {
  meta: {
    productName: 'Yillee',
    creator: 'Rainbyte Studio',
    country: 'Greece',
    contactEmail: 'help@rainbyte.studio',
    crmSignInUrl: 'https://app.yillee.com',
    supportUrl: 'https://app.yillee.com/support',
    privacyUrl: 'https://app.yillee.com/privacy',
    termsUrl: 'https://app.yillee.com/terms',
    betaNotice: 'Yillee is in active beta development. Early-access functionality may evolve.',
    legalDraftNotice: 'Legal documents linked below are currently in beta draft status.',
  },
  nav: {
    skipToContent: 'Skip to main content',
    wordmarkAriaLabel: 'Yillee — Return to top',
    features: 'Features',
    howItWorks: 'How it works',
    clientPortal: 'Client portal',
    faq: 'FAQ',
    signIn: 'Sign in',
    requestEarlyAccess: 'Request early access',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    themeLabel: 'Appearance',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeSystem: 'System',
  },
  hero: {
    betaKicker: 'Early Access Beta · For Freelancers, Web Studios & Small Digital Agencies',
    heading: 'Your studio. Every client, project, and renewal.',
    supportingCopy:
      'Bring your quotes, projects, digital assets, recurring services, operational billing, and client support requests together in one workspace.',
    primaryCta: 'Request early access',
    secondaryCta: 'Explore the features',
    scopeSummaryLabel: 'Core workspace domains',
    scopePillars: [
      {
        title: 'Clients & Digital Assets',
        description: 'Connect client contacts directly to the websites, online stores, domains, and web applications you manage for them.',
      },
      {
        title: 'Quotes & Delivery Projects',
        description: 'Prepare one-time and recurring commercial offers, preserve agreed scope terms, and organize tasks across delivery.',
      },
      {
        title: 'Recurring Services & Renewals',
        description: 'Track service coverage periods and upcoming renewal dates while keeping operational status distinct from payment status.',
      },
      {
        title: 'Operational Billing & Requests',
        description: 'Record client charges, payments, supplier costs, and support threads with an invitation-only Client Portal view.',
      },
    ],
  },
  coreValue: {
    eyebrow: 'Why studios outgrow scattered spreadsheets',
    heading: 'Keep client work, recurring services, and business follow-up organized in one workspace.',
    intro:
      'Running a web studio or independent practice means balancing active builds with ongoing client care. When records live in separate tools, everyday operational questions take too long to answer.',
    problems: [
      {
        index: '01',
        title: 'Client information spread across tools',
        problem:
          'Contacts, domain records, production URLs, and project history end up split between notes apps, spreadsheets, and old email threads.',
        resolution:
          'Yillee connects each client profile directly to their websites, stores, applications, quotes, projects, and active service agreements.',
      },
      {
        index: '02',
        title: 'Project progress and approvals difficult to follow',
        problem:
          'Agreed scope, quote terms, tasks, and client-facing milestones often drift apart once delivery begins.',
        resolution:
          'Accepted quotes preserve their commercial terms and transition into structured projects, tasks, and published portal updates.',
      },
      {
        index: '03',
        title: 'Recurring hosting and support renewals easy to miss',
        problem:
          'Annual hosting, maintenance retainers, and domain renewals slip by when tracked on manual calendars without clear coverage dates.',
        resolution:
          'Dedicated service records track coverage periods, upcoming renewal dates, and recurring amounts separately from payment state.',
      },
      {
        index: '04',
        title: 'Unclear outstanding balances',
        problem:
          'Reconciling what a client has been charged, what was paid in installments, and which supplier costs belong to a project gets murky fast.',
        resolution:
          'Operational billing logs record client charges, partial or full payments, supplier expenses, and remaining balances in one place.',
      },
      {
        index: '05',
        title: 'Support requests scattered across messages',
        problem:
          'Change requests arrive via chat, email, and calls—making it hard to tell what is pending or whether it is covered by a maintenance plan.',
        resolution:
          'Structured support requests keep public client replies, internal team notes, and service-package coverage context together.',
      },
    ],
  },
  features: {
    eyebrow: 'Core workspace capabilities',
    heading: 'Structured around the real lifecycle of studio client relationships.',
    intro:
      'From the first commercial offer to ongoing hosting and maintenance records, every item in Yillee links back to the client and digital asset it serves.',
    betaStatement: 'Yillee is in active beta development. Early-access functionality may evolve.',
    sections: {
      clientsAssets: {
        index: '01',
        title: 'Clients and digital assets',
        lead: 'Keep contacts, websites, stores, and applications connected to their projects and services.',
        details: [
          'Maintain a structured directory of client organizations, primary stakeholders, and billing contacts.',
          'Register each website, e-commerce store, web app, or domain as a distinct digital asset linked to its owner.',
          'Review past projects, active recurring service records, and open support requests associated with a specific asset.',
        ],
      },
      quotesProjects: {
        index: '02',
        title: 'Quotes and projects',
        lead: 'Prepare one-time and recurring offers, preserve agreed terms, and move accepted work into delivery.',
        details: [
          'Draft itemized quotes combining one-time project deliverables with recurring hosting or care services.',
          'Preserve agreed pricing, scope notes, and validity dates when an offer is marked accepted in the workspace.',
          'Organize delivery through connected projects and tasks while keeping the original commercial context intact.',
        ],
      },
      servicesRenewals: {
        index: '03',
        title: 'Services and renewals',
        lead: 'Track coverage periods, renewal dates, and recurring value while keeping service status separate from payment status.',
        operationalNote:
          'Operational service tracking: Yillee maintains commercial and scheduling records for your recurring services. It does not provision servers, run automated backups, or perform external infrastructure monitoring.',
        details: [
          'Record monthly, quarterly, and annual cycles for managed hosting, maintenance plans, domains, and licenses.',
          'Distinguish whether a service record is operationally active or nearing expiration versus whether its renewal charge has been paid.',
          'Review upcoming renewal dates ahead of time so your studio can confirm continuation and record charges on schedule.',
        ],
      },
      billingExpenses: {
        index: '04',
        title: 'Billing and expenses',
        lead: 'Follow client charges, recorded payments, supplier expenses, and outstanding amounts.',
        operationalNote:
          'Operational financial tracking: Yillee records commercial charges, payments, and supplier costs for studio visibility. It does not perform statutory invoicing, tax reporting (such as myDATA), accounting, or automatic payment collection.',
        details: [
          'Record scheduled client charges for project milestones and service renewals alongside received payments.',
          'Track third-party supplier expenses—such as cloud infrastructure, plugins, or contractor costs—against clients or assets.',
          'Review outstanding client balances and overdue items across your studio records.',
        ],
      },
      supportRequests: {
        index: '05',
        title: 'Support requests',
        lead: 'Track requests, public replies, internal notes, and whether work falls within an existing service package.',
        details: [
          'Centralize issue reports, content updates, and feature inquiries tied to the specific client and digital asset.',
          'Separate public replies visible to the invited client from internal notes shared only within your studio.',
          'Indicate whether a request is covered under an active support retainer or requires a separate quote.',
        ],
      },
      clientPortal: {
        index: '06',
        title: 'Client Portal',
        lead: 'Give invited clients a dedicated place to follow services, requests, published project updates, authorized billing information, and quotes.',
        details: [
          'Invite specific client contacts to their own portal view without exposing internal studio notes or supplier costs.',
          'Share published project updates, action requests, and commercial quotes in a structured interface.',
          'Let invited clients review their active service coverage periods, submit support requests, and check authorized billing balances.',
        ],
      },
    },
  },
  howItWorks: {
    eyebrow: 'How it works',
    heading: 'Four deliberate steps from first quote to ongoing care.',
    intro:
      'Yillee follows the practical workflow of agency and freelance client management—without forcing automated actions between you and your clients.',
    studioControlBannerTitle: 'Your studio stays in full control',
    studioControlBannerBody:
      'Yillee is an operational workspace controlled by your team. It does not charge cards automatically, cancel services on its own, or provision external servers behind the scenes. Your studio decides when to update service records, revise commercial terms, or prepare a quote for additional work.',
    steps: [
      {
        stepNumber: 'Step 01',
        title: 'Add a client and prepare a quote',
        description:
          'Create the client record and assemble a structured quote covering one-time build phases, recurring maintenance, or both.',
        studioControlNote: 'You control pricing, scope definitions, and when a quote is shared or marked accepted.',
      },
      {
        stepNumber: 'Step 02',
        title: 'Organize the project and its digital assets',
        description:
          'Link the accepted work to a project and register the client’s website, online store, or application as a tracked digital asset.',
        studioControlNote: 'Tasks and internal notes stay inside your workspace; only published updates appear in the Client Portal.',
      },
      {
        stepNumber: 'Step 03',
        title: 'Track recurring services, charges, and renewals',
        description:
          'Set coverage periods for hosting, care plans, or domains, and log client charges, payments, and related supplier expenses.',
        studioControlNote: 'Service status and payment status are tracked independently—nothing is auto-billed or auto-suspended.',
      },
      {
        stepNumber: 'Step 04',
        title: 'Keep client communication moving through requests and portal updates',
        description:
          'Invite clients to their portal to review published progress, check service coverage, and follow support requests in one place.',
        studioControlNote: 'You choose which contacts are invited and what billing or project information is published.',
      },
    ],
  },
  clientPortalSection: {
    eyebrow: 'Studio Workspace vs. Client Portal',
    heading: 'One shared truth. Two purposefully separated views.',
    intro:
      'Your internal workspace holds every operational detail—supplier costs, private notes, and internal tasks. The Client Portal presents invited clients with a clear, permission-aware view of their relationship with your studio.',
    studioSideTitle: 'In your Studio Workspace',
    studioSideSubtitle: 'Full operational context for freelancers & agency teams',
    studioSideItems: [
      'Complete client directory, internal contact notes, and all registered digital assets.',
      'Draft quotes, internal task breakdowns, and unpublished project preparation.',
      'Full service renewal schedules alongside third-party supplier expenses and cost margins.',
      'Internal support request notes and team discussions kept hidden from clients.',
    ],
    portalSideTitle: 'In the invited Client Portal',
    portalSideSubtitle: 'Focused visibility for authorized client contacts',
    portalSideItems: [
      'Published project updates and explicit action or review requests shared by your studio.',
      'Active service coverage periods, linked digital assets, and upcoming renewal dates.',
      'Support request submission and public reply threads with clear retainer coverage status.',
      'Shared commercial quotes, recorded charges, payments, and balances for contacts with billing access.',
    ],
    highlights: [
      {
        title: 'Individual invited accounts',
        description:
          'Clients do not register publicly. Your studio invites specific client stakeholders and controls their access.',
      },
      {
        title: 'Service coverage and upcoming renewals',
        description:
          'Clients can see which websites or apps are covered, current coverage periods, and upcoming renewal dates.',
      },
      {
        title: 'Support requests and replies',
        description:
          'Clients submit new requests and read public replies in one thread, while internal studio notes remain private.',
      },
      {
        title: 'Published updates and requested actions',
        description:
          'Share milestone updates or ask clients for content and approvals without losing feedback in long email chains.',
      },
      {
        title: 'Billing visibility based on permissions',
        description:
          'Authorized client contacts can review quotes, recorded charges, payments, and outstanding balances.',
      },
    ],
  },
  earlyAccess: {
    eyebrow: 'Early access',
    heading: 'Built for the way your studio works.',
    supportingText:
      'Yillee is currently in Beta. If you run a freelance practice, web studio, or small digital agency and want a cleaner way to organize clients, projects, renewals, and support requests, contact Rainbyte Studio to request early access.',
    primaryCta: 'Request early access',
    mailtoSubject: 'Yillee — Early access request',
    mailtoBodyTemplate: earlyAccessBodyLines,
    emailClientNotice:
      'Clicking “Request early access” opens your default email application addressed to help@rainbyte.studio with a pre-filled subject and suggested outline. No request is submitted or saved automatically by this website.',
    directEmailLabel: 'Prefer to write directly from webmail?',
    copyEmailButton: 'Copy email address',
    copiedEmailConfirmation: 'Copied help@rainbyte.studio',
    copyTemplateButton: 'Copy suggested outline',
    copiedTemplateConfirmation: 'Copied outline to clipboard',
    suggestedFieldsHeading: 'Suggested details to include in your email',
    suggestedFields: [
      'Name:',
      'Studio or company:',
      'What kind of work do you do?',
      'What would you like Yillee to help you manage?',
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    heading: 'Clear answers about scope, workflow, and availability.',
    intro:
      'Straightforward details on what Yillee is designed to manage, how the Client Portal works, and how operational tracking fits alongside your existing tools.',
    expandAll: 'Expand all',
    collapseAll: 'Collapse all',
    items: [
      {
        id: 'faq-who-is-it-for',
        question: 'Who is Yillee for?',
        answer:
          'Yillee is built for freelancers, web studios, and small digital agencies that build and maintain websites, online stores, and digital products for clients—especially teams managing both project delivery and ongoing recurring services.',
      },
      {
        id: 'faq-recurring-services',
        question: 'Can I track annual hosting and support services?',
        answer:
          'Yes. Recurring service records and renewals are a core part of Yillee. You can track coverage periods, renewal dates, billing cycles (such as monthly or annual plans), and recurring value, while keeping the operational status of a service record separate from its payment status.',
      },
      {
        id: 'faq-client-portal',
        question: 'Can clients access their own portal?',
        answer:
          'Yes. Client access is invitation-based. Your studio can invite specific client contacts to a dedicated Client Portal where they can view active service records, published project updates, quotes, support requests, and authorized billing information—without seeing your internal notes or supplier expenses.',
      },
      {
        id: 'faq-automatic-payments',
        question: 'Does Yillee collect payments automatically?',
        answer:
          'No. Yillee does not process credit cards, charge clients automatically, or auto-cancel services. It helps your studio record scheduled charges, received payments, and outstanding balances so you remain in control of billing communication.',
      },
      {
        id: 'faq-accounting-invoicing',
        question: 'Does Yillee replace accounting or statutory invoicing software?',
        answer:
          'No. Financial records in Yillee are designed strictly for operational tracking—following client charges, payments, supplier expenses, and outstanding project or service balances. It does not issue tax invoices or submit statutory filings (such as myDATA); you should continue using your dedicated accounting or invoicing software for fiscal compliance.',
      },
      {
        id: 'faq-availability',
        question: 'Is Yillee available now?',
        answer:
          'Yillee is currently in Beta and under active development. Public self-service registration is not open during Beta; early access is provided by request for freelancers, studios, and small agencies while functionality continues to evolve.',
      },
      {
        id: 'faq-request-early-access',
        question: 'How do I request early access?',
        answer:
          'You can request early access by emailing Rainbyte Studio at help@rainbyte.studio with your name, studio or company, the type of work you do, and what you would like Yillee to help you manage.',
      },
    ],
  },
  footer: {
    builtBy: 'Built by Rainbyte Studio.',
    countryLine: 'Independent software studio based in Greece.',
    navigationHeading: 'On this page',
    applicationHeading: 'Application',
    legalHeading: 'Legal & support',
    signIn: 'Sign in',
    support: 'Support',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    draftBadge: 'Draft',
    contactLabel: 'Contact',
    copyright: `© ${new Date().getFullYear()} Rainbyte Studio. All rights reserved.`,
  },
};

export const translations: Record<SupportedLocale, SiteContent> = {
  en: enContent,
};

export function getContent(locale: SupportedLocale = 'en'): SiteContent {
  return translations[locale];
}

export function buildEarlyAccessMailto(content: SiteContent): string {
  const subject = encodeURIComponent(content.earlyAccess.mailtoSubject);
  const body = encodeURIComponent(content.earlyAccess.mailtoBodyTemplate);
  return `mailto:${content.meta.contactEmail}?subject=${subject}&body=${body}`;
}
