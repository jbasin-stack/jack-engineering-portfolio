import { useState } from 'react';
import { Menu } from 'lucide-react';
import clsx from 'clsx';
import { navItems } from '../../data/navigation';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useOverSection } from '../../hooks/useOverSection';
import { useScrollVisibility } from '../../hooks/useScrollVisibility';
import { scrollToTarget } from '../../lib/scroll';
import { NavDropdown } from './NavDropdown';
import { MobileMenu } from './MobileMenu';

// All section IDs for scroll-spy tracking
const sectionIds = ['about', 'expertise', 'timeline', 'projects', 'papers', 'contact'];

export function Navigation() {
  const spySection = useActiveSection(sectionIds);
  // No section is active while the hero fills the screen
  const pastHero = useScrollVisibility(400);
  const activeSection = pastHero ? spySection : '';
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // Switch to the dark treatment while the nav sits over the timeline band
  const dark = useOverSection('timeline', 64);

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
        data-tone={dark ? 'dark' : 'light'}
        className={clsx(
          'fixed inset-x-0 top-0 z-50 border-b border-hairline backdrop-blur-[12px] transition-colors duration-300',
          dark ? 'border-white/10 bg-[oklch(0.2_0.04_258/0.85)]' : 'border-border/30 bg-background/80',
        )}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          {/* Logo -- scrolls to top */}
          <button
            onClick={handleLogoClick}
            aria-label="Back to top"
            className={clsx(
              'font-heading text-sm font-semibold tracking-architectural transition-colors',
              dark ? 'text-tl-title hover:text-tl-date' : 'text-ink hover:text-accent',
            )}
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
                    dark={dark}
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
                    dark
                      ? active
                        ? 'font-medium text-tl-title'
                        : 'text-tl-body hover:text-tl-title'
                      : active
                        ? 'font-medium text-ink'
                        : 'text-silicon-600 hover:text-ink',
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
              className={clsx(
                'rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-300',
                dark
                  ? 'bg-tl-title text-[oklch(0.2_0.04_258)] hover:bg-white'
                  : 'bg-ink text-cleanroom hover:bg-accent',
              )}
            >
              Resume
            </a>
          </div>

          {/* Mobile hamburger icon */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open menu"
            className={clsx('md:hidden', dark ? 'text-tl-title' : 'text-ink')}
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
