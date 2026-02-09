
import React, { useState } from 'react';
import { Menu, X, Flag } from 'lucide-react';

interface NavbarProps {
  onNavigate: (section: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: 'home' },
    { name: 'News', href: 'news' },
    { name: 'Manifesto', href: 'manifesto' },
    { name: 'Membership', href: 'membership' },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="flex items-center justify-center p-2 rounded-lg bg-green-800">
               <Flag className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-extrabold pti-text-gradient tracking-tighter uppercase italic">PTI 804</span>
          </div>
          
          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => onNavigate(link.href)}
                className="text-gray-700 hover:text-green-700 font-medium transition-colors"
              >
                {link.name}
              </button>
            ))}
            <button 
              onClick={() => onNavigate('membership')}
              className="bg-red-600 text-white px-6 py-2 rounded-full font-bold hover:bg-red-700 transition-all transform hover:scale-105"
            >
              Join Us
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-4 space-y-4 shadow-xl">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => {
                onNavigate(link.href);
                setIsOpen(false);
              }}
              className="block w-full text-left text-gray-700 py-2 font-medium"
            >
              {link.name}
            </button>
          ))}
          <button 
            onClick={() => {
              onNavigate('membership');
              setIsOpen(false);
            }}
            className="w-full bg-red-600 text-white px-6 py-3 rounded-xl font-bold"
          >
            Join Us
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
