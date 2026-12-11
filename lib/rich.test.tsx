import { isValidElement } from "react";
import { describe, expect, it } from "vitest";
import { richText } from "./rich";

describe("rich policy links", () => {
  it("keeps absolute HTTPS links direct in every locale", () => {
    const externalLink = richText(
      "[public deletion portal](https://bernbuild-web.msdigimark26.workers.dev/delete-account)",
      "ta",
      {},
    )[1];

    expect(isValidElement<{ href: string }>(externalLink)).toBe(true);
    if (isValidElement<{ href: string }>(externalLink)) {
      expect(externalLink.props.href).toBe("https://bernbuild-web.msdigimark26.workers.dev/delete-account");
    }
  });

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
});
