import { describe, expect, it } from "vitest";
import { en } from "./en";
import { ta } from "./ta";

describe("localized Terms & Conditions", () => {
  it("keeps English and Tamil section and block structures aligned", () => {
    const enSections = en.legal.terms.sections.map((section) =>
      section.blocks.map((block) => ("list" in block ? "list" : "paragraph")),
    );
    const taSections = ta.legal.terms.sections.map((section) =>
      section.blocks.map((block) => ("list" in block ? "list" : "paragraph")),
    );

    expect(taSections).toEqual(enSections);
  });

  it("sets matching approved publication metadata", () => {
    expect(en.legal.terms.version).toBe("1.0");
    expect(ta.legal.terms.version).toBe(en.legal.terms.version);
    expect(en.legal.terms.effectiveDate).toBe("12 December 2026");
    expect(en.legal.terms.updated).toBe("12 December 2026");
    expect(ta.legal.terms.effectiveDate).toBe("12 டிசம்பர் 2026");
    expect(ta.legal.terms.updated).toBe("12 டிசம்பர் 2026");
  });

  it("removes draft and legal-review wording from the approved Terms metadata and body", () => {
    const termsText = JSON.stringify({ en: en.legal.terms, ta: ta.legal.terms }).toLowerCase();

    expect(termsText).not.toContain("draft");
    expect(termsText).not.toContain("வரைவு");
    expect(termsText).not.toContain("legal review");
    expect(termsText).not.toContain("சட்ட மறுஆய்வு");
  });
});
