import { DownloadButton } from "@/components/shared/DownloadButton";
import { Container } from "@/components/shared/Section";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <Container className="flex h-18 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Primary" className="hidden lg:block">
          <NavLinks />
        </nav>
        <div className="flex items-center gap-3">
          <DownloadButton location="navbar" className="hidden sm:inline-flex" />
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
