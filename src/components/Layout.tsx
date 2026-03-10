import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Menu, X, Beaker } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'TOP', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Events', path: '/events' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-black/80 backdrop-blur-lg border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 rounded-full border border-gold/50 flex items-center justify-center group-hover:border-gold transition-colors">
              <Beaker className="w-5 h-5 text-gold" />
            </div>
            <span className="font-serif text-xl tracking-widest uppercase">Science BAR</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-xs uppercase tracking-[0.2em] transition-colors hover:text-gold ${
                  location.pathname === link.path ? 'text-gold' : 'text-white/60'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black border-b border-white/5 px-4 pt-2 pb-6 space-y-4"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block text-sm uppercase tracking-widest text-white/70 hover:text-gold"
            >
              {link.name}
            </Link>
          ))}
        </motion.div>
      )}
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-black border-t border-white/5 py-12">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <div className="font-serif text-2xl mb-4 tracking-widest uppercase">Science BAR</div>
      <p className="text-white/40 text-xs tracking-widest mb-8">IN HIGASHI-HIROSHIMA</p>
      <div className="flex justify-center space-x-6 mb-8">
        <a href="#" className="text-white/40 hover:text-gold transition-colors text-xs uppercase tracking-widest">Instagram</a>
        <a href="#" className="text-white/40 hover:text-gold transition-colors text-xs uppercase tracking-widest">Twitter</a>
        <a href="#" className="text-white/40 hover:text-gold transition-colors text-xs uppercase tracking-widest">Facebook</a>
      </div>
      <p className="text-white/20 text-[10px] uppercase tracking-[0.3em]">
        &copy; {new Date().getFullYear()} Science BAR in Higashi-Hiroshima. All Rights Reserved.
      </p>
    </div>
  </footer>
);

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        {children}
      </main>
      <Footer />
    </div>
  );
};
