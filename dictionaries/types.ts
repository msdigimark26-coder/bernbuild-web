/** A paragraph or a bulleted list inside a policy section. Text may contain {placeholders} and [link text](/path). */
export type LegalBlock = { p: string } | { list: string[] };

export interface LegalSection {
  heading: string;
  blocks: LegalBlock[];
}

export interface LegalDoc {
  metaTitle: string;
  metaDescription: string;
  title: string;
  intro: string;
  sections: LegalSection[];
  version?: string;
  effectiveDate?: string;
  updated?: string;
}

export interface FeatureText {
  title: string;
  summary: string;
  description: string;
  benefits: string[];
  useCases: string[];
  note?: string;
  /** Label for a download button under the feature. */
  cta?: string;
  /** Alt text when the feature is shown with an app screenshot. */
  alt?: string;
}

export interface CalculatorText {
  name: string;
  description: string;
  covers?: string[];
  exampleUse?: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface TitledText {
  title: string;
  text: string;
}
