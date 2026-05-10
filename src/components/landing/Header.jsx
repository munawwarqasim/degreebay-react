import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Users, ShoppingCart } from 'lucide-react';
import { useCart } from '@/hooks/useCart';

const Header = ({ setIsCartOpen }) => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { cartItems } = useCart();

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleScroll = () => {
    setScrolled(window.scrollY > 10);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  useEffect(() => {
    setIsMenuOpen(false);
    setDropdownOpen(false);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownRef]);
  
  const navLinkClass = "text-slate-300 hover:text-primary transition-colors duration-300 font-medium";
  const activeLinkClass = "text-primary";
  
  return (
    <header className={`dark fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled || isMenuOpen ? 'bg-background/80 backdrop-blur-lg border-b border-border' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}>
            <Link to="/" className="flex items-center space-x-2">
              <img src="https://drive.google.com/thumbnail?id=1sJT4WWsFiQYreW1A4KSO6xLMJ9ZtMA34&sz=s4000" alt="Edulease EdTech Logo" className="h-20" style={{ mixBlendMode: 'lighten' }}/>
            </Link>
          </motion.div>
          
          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-6">
            <NavLink to="/" className={({isActive}) => isActive ? `${navLinkClass} ${activeLinkClass}` : navLinkClass}>Home</NavLink>
            <NavLink to="/about-us" className={({isActive}) => isActive ? `${navLinkClass} ${activeLinkClass}` : navLinkClass}>About Us</NavLink>
            <div className="relative" ref={dropdownRef}>
              <button onClick={() => setDropdownOpen(!isDropdownOpen)} className={`flex items-center transition-colors duration-300 font-medium ${isDropdownOpen ? 'text-primary' : 'text-slate-300 hover:text-primary'}`}>
                Programs <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}/>
              </button>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute top-full left-0 mt-2 w-56 bg-card rounded-md shadow-lg py-2 z-10 border border-border"
                >
                  <NavLink to="/ug-programs" className={({isActive}) => `block px-4 py-2 text-sm ${isActive ? activeLinkClass : 'text-foreground'} hover:bg-secondary`}>Undergraduate Programs</NavLink>
                  <NavLink to="/pg-programs" className={({isActive}) => `block px-4 py-2 text-sm ${isActive ? activeLinkClass : 'text-foreground'} hover:bg-secondary`}>Postgraduate Programs</NavLink>
                  <NavLink to="/diploma-programs" className={({isActive}) => `block px-4 py-2 text-sm ${isActive ? activeLinkClass : 'text-foreground'} hover:bg-secondary`}>Diploma Programs</NavLink>
                  <NavLink to="/iit-programs" className={({isActive}) => `block px-4 py-2 text-sm ${isActive ? activeLinkClass : 'text-foreground'} hover:bg-secondary`}>IIT Programs</NavLink>
                </motion.div>
              )}
            </div>
            <NavLink to="/ugc-compliance" className={({isActive}) => isActive ? `${navLinkClass} ${activeLinkClass}` : navLinkClass}>UGC Compliance</NavLink>
            <NavLink to="/media" className={({isActive}) => isActive ? `${navLinkClass} ${activeLinkClass}` : navLinkClass}>Media</NavLink>
            <NavLink to="/notifications" className={({isActive}) => isActive ? `${navLinkClass} ${activeLinkClass}` : navLinkClass}>Notifications</NavLink>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-3">
            <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-slate-300 hover:text-primary transition-colors group"
                aria-label="Open cart"
            >
                <ShoppingCart className="h-6 w-6 group-hover:scale-110 transition-transform" />
                {cartItemCount > 0 && (
                    <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full shadow-sm">
                        {cartItemCount}
                    </span>
                )}
            </button>
            <a href="https://partner.teamleaseedtech.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-amber-300 font-bold flex items-center space-x-2 transition-colors text-sm">
              <Users className="h-4 w-4" />
              <span>Login</span>
            </a>
            <Button asChild variant="default" className="bg-primary hover:bg-primary/90 text-primary-foreground h-9 text-sm">
               <a href="https://wa.me/919495710181" target="_blank" rel="noopener noreferrer">
                Contact
              </a>
            </Button>
          </div>

          {/* Mobile Actions */}
          <div className="md:hidden flex items-center gap-4">
            <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-foreground"
                aria-label="Open cart"
            >
                <ShoppingCart className="h-6 w-6" />
                {cartItemCount > 0 && (
                    <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full">
                        {cartItemCount}
                    </span>
                )}
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6 text-foreground" /> : <Menu className="h-6 w-6 text-foreground" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div initial={{opacity:0, height:0}} animate={{opacity:1, height: 'auto'}} className="md:hidden bg-background/95 border-t border-border overflow-hidden">
          <nav className="flex flex-col items-center space-y-4 py-6 px-4">
            <NavLink to="/" className={({isActive}) => `block w-full text-center py-2 ${isActive ? activeLinkClass : 'text-foreground'}`}>Home</NavLink>
            <NavLink to="/about-us" className={({isActive}) => `block w-full text-center py-2 ${isActive ? activeLinkClass : 'text-foreground'}`}>About Us</NavLink>
            <NavLink to="/ug-programs" className={({isActive}) => `block w-full text-center py-2 ${isActive ? activeLinkClass : 'text-foreground'}`}>UG Programs</NavLink>
            <NavLink to="/pg-programs" className={({isActive}) => `block w-full text-center py-2 ${isActive ? activeLinkClass : 'text-foreground'}`}>PG Programs</NavLink>
            <NavLink to="/diploma-programs" className={({isActive}) => `block w-full text-center py-2 ${isActive ? activeLinkClass : 'text-foreground'}`}>Diploma Programs</NavLink>
            <NavLink to="/iit-programs" className={({isActive}) => `block w-full text-center py-2 ${isActive ? activeLinkClass : 'text-foreground'}`}>IIT Programs</NavLink>
            <NavLink to="/ugc-compliance" className={({isActive}) => `block w-full text-center py-2 ${isActive ? activeLinkClass : 'text-foreground'}`}>UGC Compliance</NavLink>
            <NavLink to="/media" className={({isActive}) => `block w-full text-center py-2 ${isActive ? activeLinkClass : 'text-foreground'}`}>Media</NavLink>
            <NavLink to="/notifications" className={({isActive}) => `block w-full text-center py-2 ${isActive ? activeLinkClass : 'text-foreground'}`}>Notifications</NavLink>
            <a href="https://partner.teamleaseedtech.com/" target="_blank" rel="noopener noreferrer" className={'text-foreground' + " block w-full text-center py-2"}>Institution Login</a>
            <Button asChild className="w-full max-w-xs mx-auto mt-4">
              <a href="https://wa.me/919495710181" target="_blank" rel="noopener noreferrer">
                Contact Us
              </a>
            </Button>
          </nav>
        </motion.div>
      )}
    </header>
  );
};

export default Header;