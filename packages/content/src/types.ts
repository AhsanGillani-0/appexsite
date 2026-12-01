export type DivisionId = "group" | "consultant" | "courier" | "transport";

export type ClaimSource = "client-brief" | "client-confirmed-doc" | "placeholder";

export interface VerifiableClaim<T = string> {
  readonly id: string;
  readonly label: string;
  readonly value: T;
  readonly verified: boolean;
  readonly source: ClaimSource;
  readonly note?: string;
}

export interface PagePublicationConfig {
  readonly path: string;
  readonly division: DivisionId;
  readonly title: string;
  readonly seoTitle: string;
  readonly seoDescription: string;
  readonly published: boolean;
  readonly indexable: boolean;
  readonly gatedReason?: string;
  readonly requiredClaims?: readonly string[];
}

export interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly children?: readonly NavItem[];
}

export interface ProcessStep {
  readonly stepNumber: string;
  readonly title: string;
  readonly description: string;
}

export interface FaqEntry {
  readonly id: string;
  readonly category: string;
  readonly question: string;
  readonly answer: string;
}

export interface ServiceDetail {
  readonly slug: string;
  readonly path: string;
  readonly division: DivisionId;
  readonly eyebrow: string;
  readonly title: string;
  readonly summary: string;
  readonly scopeNotes: readonly string[];
  readonly preparationFocus: readonly string[];
  readonly boundaryNotice: string;
  readonly ctaLabel: string;
  readonly ctaHref: string;
  readonly published: boolean;
}

export interface InsightArticle {
  readonly slug: string;
  readonly title: string;
  readonly excerpt: string;
  readonly category: string;
  readonly readingTime: string;
  readonly publishedDateLabel: string;
  readonly divisionTag: string;
  readonly bodyParagraphs: readonly string[];
  readonly published: boolean;
}

export interface FormFieldConfig {
  readonly name: string;
  readonly label: string;
  readonly type: "text" | "email" | "tel" | "select" | "textarea";
  readonly required: boolean;
  readonly placeholder?: string;
  readonly helperText?: string;
  readonly options?: readonly string[];
  readonly step?: 1 | 2;
}

export interface DivisionCardContent {
  readonly id: Exclude<DivisionId, "group">;
  readonly name: string;
  readonly tagline: string;
  readonly summary: string;
  readonly markets: readonly string[];
  readonly highlights: readonly string[];
  readonly ctaLabel: string;
  readonly accentHex: string;
}

