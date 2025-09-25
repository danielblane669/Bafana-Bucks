import React, { useState } from 'react';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import Logo from './Logo';
import { useAuth } from '../contexts/AuthContext';

// Fix: Extracted props to an interface to resolve 'children' prop type error.
interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  onClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
}

// Fix: Re-introduced React.FC and converted to a const arrow function to resolve type errors with the 'children' prop.
const NavLink: React.FC<NavLinkProps> = ({ href, children, onClick }) => {
  return (
    <a 
      href={href} 
      onClick={(e) => onClick(e, href)}
      className="text-gray-600 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
      aria-label={`Scroll to ${children} section`}
    >
      {children}
    </a>
  );
}

const Header = () => {
  const { currentUser, openAuthModal } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      // After logout, the AuthProvider will automatically update the UI.
      // No hard redirect is needed.
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false); // Close mobile menu on link click
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="/" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <Logo />
          </a>
          
          <div className="hidden md:flex items-center space-x-2">
            {!currentUser && (
              <nav className="space-x-1">
                <NavLink href="#home" onClick={handleNavLinkClick}>Home</NavLink>
                <NavLink href="#about" onClick={handleNavLinkClick}>About</NavLink>
                <NavLink href="#contact" onClick={handleNavLinkClick}>Contact</NavLink>
              </nav>
            )}
            
            <div className="w-px h-6 bg-gray-200 mx-3"></div>

            {currentUser ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600 hidden sm:block">Welcome, {currentUser.displayName || currentUser.email}</span>
                <button
                  onClick={handleLogout}
                  className="bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-full text-sm hover:bg-gray-300 transition-all"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={openAuthModal}
                className="bg-green-600 text-white font-bold py-2 px-5 rounded-full text-sm hover:bg-green-700 transition-all"
              >
                Login / Sign Up
              </button>
            )}
          </div>
          
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Open main menu">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4">
            <nav className="flex flex-col space-y-2">
              {!currentUser && (
                <>
                  <a href="#home" onClick={(e) => handleNavLinkClick(e, '#home')} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-green-600 hover:bg-gray-50">Home</a>
                  <a href="#about" onClick={(e) => handleNavLinkClick(e, '#about')} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-green-600 hover:bg-gray-50">About</a>
                  <a href="#contact" onClick={(e) => handleNavLinkClick(e, '#contact')} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-green-600 hover:bg-gray-50">Contact</a>
                </>
              )}
              <div className="pt-2 mt-2 border-t">
                {currentUser ? (
                  <div className="px-3 py-2">
                    <p className="text-sm text-gray-600 mb-3">Welcome, {currentUser.displayName || currentUser.email}</p>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left bg-gray-200 text-gray-700 font-semibold py-2 px-3 rounded-md hover:bg-gray-300 transition-all"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => { openAuthModal(); setIsMenuOpen(false); }}
                    className="block w-full text-left bg-green-600 text-white font-bold py-2 px-3 rounded-md hover:bg-green-700 transition-all"
                  >
                    Login / Sign Up
                  </button>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;