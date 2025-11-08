import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X, User } from 'lucide-react';
import { NAV_ITEMS } from '@/constants/navigation';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { cn } from '@/lib/utils';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const { isScrolled } = useScrollPosition();

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white relative',
        isScrolled ? '' : ''
      )}
    >
      <div className="flex items-center h-16 sm:h-18 lg:h-20 px-4 sm:px-6 lg:px-8">
        {/* Logo - Left Corner - Prada Style */}
        <Link 
          to="/" 
          className="text-xl sm:text-2xl lg:text-3xl font-serif hover:opacity-80 transition-opacity duration-300 font-extrabold ml-0 sm:ml-2 lg:ml-4 uppercase flex-shrink-0"
          style={{ 
            color: '#000000', 
            letterSpacing: '0.08em',
            fontWeight: '900'
          }}
        >
          DEALTREE
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2.5 ml-auto min-w-[44px] min-h-[44px] flex items-center justify-center text-black"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={22} strokeWidth={2} /> : <Menu size={22} strokeWidth={2} />}
        </button>

        {/* Desktop Navigation - Prada Style - Centered */}
        <div className="flex-1 flex items-center justify-center min-w-0 hidden lg:flex">
          <nav className="flex items-center justify-center gap-x-6 xl:gap-x-7 2xl:gap-x-8 h-full">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.name}
                className="relative group flex items-center justify-center h-full"
                onMouseEnter={() => setActiveMenu(item.name)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <Link
                  to={item.href}
                  className="text-[10px] xl:text-[11px] 2xl:text-xs font-sans font-medium hover:opacity-70 transition-all duration-200 py-0 relative antialiased uppercase whitespace-nowrap flex items-center h-full group/link pb-1"
                  style={{ 
                    fontFeatureSettings: '"liga" 1, "kern" 1',
                    WebkitFontSmoothing: 'antialiased',
                    MozOsxFontSmoothing: 'grayscale',
                    color: '#000000',
                    letterSpacing: '0.18em',
                    fontWeight: '500',
                    lineHeight: '1.5'
                  }}
                >
                  {item.name}
                  <span className="absolute bottom-[-4px] left-0 w-0 h-[1.5px] bg-black group-hover/link:w-full transition-all duration-300"></span>
                </Link>

                {/* Mega Menu */}
                {item.megaMenu && activeMenu === item.name && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-screen max-w-4xl z-50">
                    <div className="bg-background border border-border shadow-lg p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                      {item.megaMenu.map((section) => (
                        <div key={section.title}>
                          <h3 className="font-serif text-lg mb-4 font-semibold uppercase tracking-wide" style={{ letterSpacing: '0.05em', color: '#000000' }}>{section.title}</h3>
                          <ul className="space-y-2">
                            {section.links.map((link) => (
                              <li key={link.name}>
                                <Link
                                  to={link.href}
                                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                >
                                  {link.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-x-4 sm:gap-x-5 lg:gap-x-6 mr-0 sm:mr-2 lg:mr-4 flex-shrink-0">
            <button 
              className="p-2 sm:p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center hover:opacity-70 transition-opacity duration-200 touch-manipulation text-black" 
              aria-label="Search"
            >
              <Search size={20} className="sm:w-5 sm:h-5" strokeWidth={1.5} />
            </button>
            <button 
              className="p-2 sm:p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center hover:opacity-70 transition-opacity duration-200 touch-manipulation text-black" 
              aria-label="Account"
            >
              <User size={20} className="sm:w-5 sm:h-5" strokeWidth={1.5} />
            </button>
            <button 
              className="p-2 sm:p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center hover:opacity-70 transition-opacity duration-200 touch-manipulation text-black" 
              aria-label="Shopping bag"
            >
              <ShoppingBag size={20} className="sm:w-5 sm:h-5" strokeWidth={1.5} />
            </button>
          </div>
      </div>
      
      {/* Thin Grey Separator Line - Prada Style */}
      <div className="hidden lg:block absolute bottom-0 left-0 right-0 h-[1px] bg-gray-200"></div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav className="container-luxury py-4 sm:py-6 space-y-3 sm:space-y-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="block text-base sm:text-lg font-sans font-medium hover:opacity-70 transition-opacity uppercase py-2 sm:py-3 min-h-[44px] flex items-center"
                style={{ letterSpacing: '0.15em', color: '#000000', fontWeight: '500' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
