import { isValidElement } from "react";
import { describe, expect, it } from "vitest";
import { richText } from "./rich";

describe("rich policy links", () => {
  it("localizes relative policy links", () => {
    const internalLink = richText("[privacy policy](/privacy)", "ta", {})[1];

    expect(isValidElement<{ href: string }>(internalLink)).toBe(true);
    if (isValidElement<{ href: string }>(internalLink)) {
      expect(internalLink.props.href).toBe("/ta/privacy");
    }
  });

  it("localizes the account deletion link", () => {
    const internalLink = richText("[account deletion portal](/delete-account)", "ta", {})[1];

    expect(isValidElement<{ href: string }>(internalLink)).toBe(true);
    if (isValidElement<{ href: string }>(internalLink)) {
      expect(internalLink.props.href).toBe("/ta/delete-account");
    }
  });

  it("keeps deletion links on the current permanent site in both languages", () => {
    const englishLink = richText("[public account deletion portal](/delete-account)", "en", {})[1];
    const tamilLink = richText("[பொது கணக்கு நீக்கல் தளம்](/delete-account)", "ta", {})[1];

    expect(isValidElement<{ href: string }>(englishLink) && englishLink.props.href).toBe("/delete-account");
    expect(isValidElement<{ href: string }>(tamilLink) && tamilLink.props.href).toBe("/ta/delete-account");
  });
});
