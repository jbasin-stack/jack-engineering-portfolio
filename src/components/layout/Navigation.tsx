import { useState } from 'react';
import { Menu } from 'lucide-react';
import clsx from 'clsx';
import { navItems } from '../../data/navigation';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useScrollVisibility } from '../../hooks/useScrollVisibility';
import { scrollToTarget } from '../../lib/scroll';
import { NavDropdown } from './NavDropdown';
import { MobileMenu } from './MobileMenu';

// All section IDs for scroll-spy tracking
const sectionIds = ['about', 'expertise', 'timeline', 'projects', 'papers', 'off-the-clock', 'contact'];

export function Navigation() {
  const spySection = useActiveSection(sectionIds);
  // No section is active while the hero fills the screen
  const pastHero = useScrollVisibility(400);
  const activeSection = pastHero ? spySection : '';
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  function handleNavClick(href: string) {
    scrollToTarget(href);
  }

  function handleLogoClick() {
    scrollToTarget(0);
  }

  // Check if a nav item (or any of its children) matches the active section
  function isItemActive(item: (typeof navItems)[number]): boolean {
    const itemId = item.href.replace('#', '');
    if (activeSection === itemId) return true;
    if (item.children) {
      return item.children.some((child) => activeSection === child.href.replace('#', ''));
    }
    return false;
  }

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 border-b border-hairline border-border/30 bg-background/80 backdrop-blur-[12px]"
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          {/* Logo -- scrolls to top */}
          <button
            onClick={handleLogoClick}
            aria-label="Back to top"
            className="font-heading text-base font-semibold tracking-tight text-ink transition-colors hover:text-accent"
          >
            JB
          </button>

          {/* Desktop nav links */}
          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => {
              if (item.children) {
                return (
                  <NavDropdown
                    key={item.href}
                    item={item}
                    activeSection={activeSection}
                    onNavigate={handleNavClick}
                  />
                );
              }

              const active = isItemActive(item);
              return (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={clsx(
                    'text-sm transition-colors duration-300',
                    active ? 'font-medium text-ink' : 'text-silicon-600 hover:text-ink',
                  )}
                >
                  {item.label}
                </button>
              );
            })}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-ink px-4 py-1.5 text-sm font-medium text-cleanroom transition-colors duration-300 hover:bg-accent"
            >
              Resume
            </a>
          </div>

          {/* Mobile hamburger icon */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open menu"
            className="text-ink md:hidden"
          >
            <Menu size={24} strokeWidth={1.5} />
          </button>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onNavigate={handleNavClick}
      />
    </>
  );
}
