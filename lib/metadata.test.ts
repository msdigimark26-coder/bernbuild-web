import { describe, expect, it } from "vitest";
import { pageMetadata } from "./metadata";

describe("Tamil account deletion metadata", () => {
  it("uses the correct canonical URL and language alternates", () => {
    const metadata = pageMetadata({
      lang: "ta",
      title: "Delete account",
      description: "Request deletion of your BernBuild account.",
      path: "/delete-account",
    });

    expect(metadata.alternates).toMatchObject({
      canonical: "/ta/delete-account",
      languages: {
        en: "/delete-account",
        ta: "/ta/delete-account",
        "x-default": "/delete-account",
      },
    });
  });
});
