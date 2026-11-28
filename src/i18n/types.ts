// The full copy deck for one locale. Every user-visible string on the site
// lives in one of these objects — pages contain structure, never prose.

export interface PageMetaCopy {
  title: string;
  description: string;
}

export interface FeatureItem {
  title: string;
  body: string;
  /** The bolded "So …" benefit line rendered after the body. */
  so: string;
}

export interface ClusterCopy {
  eyebrow: string;
  title: string;
  intro: string;
  imageAlt: string;
  features: FeatureItem[];
}

export interface CtaCopy {
  title: string;
  body: string;
  button: string;
}

/** The "Book a demo" form, the site's one call to action: for a single building or for a company with many. */
export interface DemoCopy {
  title: string;
  intro: string;
  name: string;
  nameRequired: string;
  email: string;
  emailRequired: string;
  company: string;
  buildings: string;
  message: string;
  messagePlaceholder: string;
  submit: string;
  note: string;
  sentTitle: string;
  sentBody: string;
  close: string;
  error: string;
  errorBusy: string;
}

/** A paragraph, or a bullet list when given as an array. */
export type LegalBlock = string | string[];

export interface LegalDoc {
  title: string;
  updated: string;
  intro: string;
  /** processors: the sub-processor table is rendered after the section's body. */
  sections: { heading: string; body: LegalBlock[]; processors?: boolean }[];
}

/** Privacy policy and terms. Optional: a locale without it links to the English pages. */
export interface LegalCopy {
  updatedLabel: string;
  processorColumns: { name: string; purpose: string; data: string; location: string };
  processors: { name: string; purpose: string; data: string; location: string }[];
  privacy: LegalDoc;
  terms: LegalDoc;
}

export interface Copy {
  /** The language's own name for itself — shown in the switcher. */
  langName: string;

  meta: {
    home: PageMetaCopy;
    features: PageMetaCopy;
    neighbours: PageMetaCopy;
    manifesto: PageMetaCopy;
    notFound: PageMetaCopy;
    privacy?: PageMetaCopy;
    terms?: PageMetaCopy;
  };

  header: {
    why: string;
    features: string;
    neighbours: string;
    manifesto: string;
    openApp: string;
    languageLabel: string;
  };

  /** Shown instead of opening the app while sign-ups are paused for the redesign. */
  comingSoon: {
    eyebrow: string;
    title: string;
    body: string;
    comeBack: string;
    button: string;
  };

  footer: {
    tagline: string;
    why: string;
    features: string;
    neighbours: string;
    manifesto: string;
    openApp: string;
    help: string;
    privacy: string;
    terms: string;
    legal: string;
  };

  home: {
    heroAlt: string;
    heroLine1: string;
    heroLine2Pre: string;
    heroAccent: string;
    heroLede: string;
    ctaPrimary: string;
    ctaSecondary: string;
    whyEyebrow: string;
    whyTitle1: string;
    whyTitle2: string;
    whyLede: string;
    /** titleAccent, when set, is rendered before title with the golden
     *  accent-underline highlight (same treatment as the hero). */
    golden: { label: string; titleAccent?: string; title: string; body: string }[];
    /** The two ways a building is run, side by side: the site speaks to both at once. */
    pathsEyebrow: string;
    pathsTitle: string;
    paths: { kicker: string; title: string; body: string }[];
    quote: string;
    quoteCite: string;
    momentsEyebrow: string;
    momentsTitle: string;
    moments: { kicker: string; title: string; body: string }[];
    teaserEyebrow: string;
    teaserTitle: string;
    teaserProse: string;
    teaserImgAlt: string;
    privacyPre: string;
    privacyStrong: string;
    privacyPost: string;
    teaserLink: string;
    faqEyebrow: string;
    faqTitle: string;
    faq: { q: string; a: string }[];
    cta: CtaCopy;
  };

  features: {
    heroEyebrow: string;
    heroTitle: string;
    heroLede: string;
    heroAlt: string;
    clusters: ClusterCopy[];
    quote: string;
    cta: CtaCopy;
  };

  neighbours: {
    heroEyebrow: string;
    heroTitle: string;
    heroLede: string;
    heroAlt: string;
    oldEyebrow: string;
    oldTitle: string;
    oldP1: string;
    oldP2: string;
    wayEyebrow: string;
    wayTitle: string;
    steps: { title: string; body: string }[];
    proofEyebrow: string;
    proofTitle: string;
    proofP1: string;
    proofP2: string;
    proofButton: string;
    proofImgAlt: string;
    trustEyebrow: string;
    trustTitle: string;
    trust: { kicker: string; title: string; body: string }[];
    bandAlt: string;
    bandCaption: string;
    cta: CtaCopy;
  };

  manifesto: {
    heroEyebrow: string;
    heroTitle: string;
    heroLede: string;
    heroAlt: string;
    beliefs: { title: string; body: string }[];
    bandAlt: string;
    bandCaption: string;
    quote: string;
    quoteCite: string;
    cta: CtaCopy;
  };

  notFound: {
    title: string;
    lede: string;
    button: string;
  };

  demo: DemoCopy;
  legal?: LegalCopy;
}
