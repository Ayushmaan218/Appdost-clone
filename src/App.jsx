import React, { useState } from 'react';

const Menu = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const X = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const ArrowRight = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const CheckCircle = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);


const ReactIcon = () => (
  <svg viewBox="-11.5 -10.23174 23 20.46348" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-blue-400">
    <circle cx="0" cy="0" r="2.05" fill="currentColor" />
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);

const NodeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-green-500">
    <path d="M11.39 1.011l-8.08 4.63c-.4.23-.66.66-.66 1.12v9.31c0 .46.26.89.66 1.12l8.08 4.63c.4.23.9.23 1.3 0l8.08-4.63c.4-.23.66-.66.66-1.12v-9.31c0-.46-.26-.89-.66-1.12l-8.08-4.63c-.4-.22-.9-.22-1.3 0zm-.05 1.72l6.98 4-6.98 4-6.98-4 6.98-4zm-8.03 5.37l7.33 4.22v8.48l-7.33-4.25v-8.45zm15.36 0v8.45l-7.33 4.25v-8.48l7.33-4.22z" />
  </svg>
);

const PythonIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-blue-500">
    <path d="M14.23 3.481c-1.3 0-2.58.21-3.79.6-1.22.4-2.34.98-3.34 1.71-.98.73-1.84 1.63-2.54 2.66s-1.21 2.22-1.4 3.51c-.19 1.3-.19 2.66 0 4.02.19 1.35.59 2.65 1.18 3.85.59 1.2 1.36 2.29 2.29 3.2.93.9 2.01 1.63 3.19 2.2.1.05.2.06.3.06.21 0 .41-.09.55-.25.29-.32.26-.82-.06-1.11-.9-.8-1.69-1.72-2.32-2.73-.64-1.01-1.1-2.09-1.38-3.21-.27-1.1-.35-2.22-.25-3.33.1-.15.21-.29.33-.42.48-.52 1.03-.97 1.63-1.35.6-.38 1.25-.68 1.93-.9.68-.22 1.38-.35 2.09-.39.71-.04 1.41.02 2.09.16.68.14 1.34.37 1.96.67.62.3 1.2.68 1.73 1.11.53.43 1 .92 1.4 1.46.4.54.72 1.13.96 1.76.24.63.38 1.29.43 1.95.05.66.01 1.32-.1 1.96-.11.64-.3 1.28-.56 1.88-.26.6-.59 1.17-.98 1.69-.39.52-.84.99-1.34 1.39-.5.4-.04.75.21.94.13.1.28.15.43.15.2 0 .4-.08.55-.24.78-.6-1.47-1.32-2.04-2.13.57-.81-1.03-1.71-1.34-2.66.31-.95.47-1.94.47-2.93 0-1.3-.21-2.58-.6-3.79-.4-1.22-.98-2.34-1.71-3.34-.73-.98-1.63-1.84-2.66-2.54s-2.22-1.21-3.51-1.4c-1.3-.19-2.66-.19-4.02 0zM9.77 11.519c1.3 0 2.58-.21 3.79-.6 1.22-.4 2.34-.98 3.34-1.71.98-.73 1.84-1.63 2.54-2.66s1.21-2.22 1.4-3.51c.19-1.3.19-2.66 0-4.02-.19-1.35-.59-2.65-1.18-3.85-.59-1.2-1.36-2.29-2.29-3.2-.93-.9-2.01-1.63-3.19-2.2-.1-.05-.2-.06-.3-.06-.21 0-.41.09-.55-.25-.29-.32-.26-.82.06-1.11.9-.8 1.69-1.72 2.32-2.73.64-1.01 1.1-2.09 1.38-3.21.27-1.1.35-2.22.25-3.33-.1-.15-.21-.29-.33-.42-.48-.52-1.03-.97-1.63-1.35-.6-.38-1.25-.68-1.93-.9-.68-.22-1.38-.35-2.09-.39-.71-.04-1.41.02-2.09.16-.68.14-1.34.37-1.96.67-.62.3-1.2.68-1.73 1.11-.53.43-1 .92-1.4 1.46-.4.54-.72 1.13-.96 1.76-.24.63-.38 1.29-.43 1.95-.05.66-.01 1.32.1 1.96.11.64.3 1.28.56 1.88-.26.6.59 1.17-.98 1.69-.39.52-.84.99-1.34 1.39-.5.4.04.75-.21.94-.13.1-.28.15-.43.15-.2 0-.4-.08-.55-.24-.78-.6-1.47-1.32-2.04-2.13-.57-.81-1.03-1.71-1.34-2.66-.31-.95-.47-1.94-.47-2.93 0-1.3.21-2.58.6-3.79.4-1.22.98-2.34-1.71-3.34.73-.98-1.63-1.84-2.66-2.54s2.22-1.21 3.51-1.4c1.3-.19 2.66-.19 4.02 0z" />
  </svg>
);

const Briefcase = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

const Code = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const Layout = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <line x1="3" y1="9" x2="21" y2="9" />
    <line x1="9" y1="21" x2="9" y2="9" />
  </svg>
);

const Smartphone = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
  </svg>
);

const Cloud = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
  </svg>
);

const Shield = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const Linkedin = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Twitter = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
);

const Github = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const Instagram = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const MapPin = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const Mail = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const Phone = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const PageHeader = ({ title, subtitle }) => (
  <section className="pt-40 pb-20 bg-gray-900 text-center">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">{title}</h1>
      <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">{subtitle}</p>
    </div>
  </section>
);


// --- Reusable Components ---

const SectionTitle = ({ children }) => (
  <h2 className="text-3xl md:text-4xl font-bold text-center text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-blue-600 mb-4">
    {children}
  </h2>
);

const SectionSubtitle = ({ children }) => (
  <p className="text-lg text-gray-400 text-center max-w-2xl mx-auto mb-12">
    {children}
  </p>
);

const PrimaryButton = ({ children, className = '' }) => (
  <button
    className={`px-6 py-3 rounded-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 ${className}`}
  >
    {children}
  </button>
);

const SecondaryButton = ({ children, className = '' }) => (
  <button
    className={`px-6 py-3 rounded-lg font-semibold bg-gray-800 text-gray-100 border border-gray-700 hover:bg-gray-700 transition-all duration-300 transform hover:scale-105 ${className}`}
  >
    {children}
  </button>
);

// --- 1. Navbar Component ---

const Navbar = ({ currentPage, setCurrentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = ['Home', 'Services', 'Portfolio', 'Careers', 'Blog', 'Contact'];

  const handleNavClick = (link) => {
    setCurrentPage(link);
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-950/80 backdrop-blur-lg border-b border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="shrink-0 flex items-center">
            <svg width="40" height="40" viewBox="0 0 132 132" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" clipRule="evenodd" d="M66 0C102.467 0 132 29.5329 132 66C132 102.467 102.467 132 66 132C29.5329 132 0 102.467 0 66C0 29.5329 29.5329 0 66 0ZM66 120C96.3757 120 120 96.3757 120 66C120 35.6243 96.3757 12 66 12C35.6243 12 12 35.6243 12 66C12 96.3757 35.6243 120 66 120Z" fill="url(#paint0_linear)"/>
              <path d="M84.4531 43.1903L63.0249 84.1565H42.3484L30.8242 63.48L42.3484 43.1903H63.4116L74.5491 63.48L84.4531 43.1903Z" fill="url(#paint1_linear)"/>
              <path d="M101.176 63.48L90.0381 84.1565H69.3616L90.4248 43.1903H101.176V63.48Z" fill="url(#paint2_linear)"/>
              <defs>
                <linearGradient id="paint0_linear" x1="66" y1="0" x2="66" y2="132" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#00B2FF"/>
                  <stop offset="1" stopColor="#006AFF"/>
                </linearGradient>
                <linearGradient id="paint1_linear" x1="57.6387" y1="43.1903" x2="57.6387" y2="84.1565" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#00B2FF"/>
                  <stop offset="1" stopColor="#006AFF"/>
                </linearGradient>
                <linearGradient id="paint2_linear" x1="85.2686" y1="43.1903" x2="85.2686" y2="84.1565" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#00B2FF"/>
                  <stop offset="1" stopColor="#006AFF"/>
                </linearGradient>
              </defs>
            </svg>
            <span className="ml-3 text-2xl font-bold text-white">
              AppDost
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link);
                }}
                className={`text-gray-300 hover:text-blue-400 transition-colors duration-300 font-medium ${
                  currentPage === link ? 'text-blue-400! font-semibold' : ''
                }`}
              >
                {link}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-white"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-gray-900 border-t border-gray-800">
          <div className="flex flex-col space-y-4 px-4 py-6">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link);
                }}
                className={`block text-gray-300 hover:text-blue-400 transition-colors duration-300 font-medium text-lg px-2 py-1 ${
                  currentPage === link ? 'text-blue-400!' : ''
                }`}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

// --- 2. Hero Component ---

const Hero = () => {
  return (
    <section className="pt-10 pb-10  relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-160 h-160 bg-blue-900/30 rounded-full blur-[150px]"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-full text-sm font-medium text-blue-300 mb-6">
            Complete IT Solution Provider Since 2025
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight text-balance">
            Transform Your
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600"> Ideas Into </span>
            Digital Reality
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 text-balance">
            Your trusted partner for comprehensive IT solutions. From mobile apps to enterprise software, we bring innovation and excellence to every project.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <PrimaryButton className="w-full sm:w-auto">
              Explore Our Services <ArrowRight className="w-5 h-5" />
            </PrimaryButton>
            <SecondaryButton className="w-full sm:w-auto">
              Get Free Consultation
            </SecondaryButton>
          </div>
        </div>

        {/* Floating Info Cards (A simplified, cleaner take) */}
        <div className="hidden lg:block absolute top-1/4 right-[5%]">
          <InfoCard icon={<Code className="w-6 h-6 text-blue-400" />} title="Web Development" text="+10 Projects" />
        </div>
        <div className="hidden lg:block absolute top-1/2 right-[15%]">
          <InfoCard icon={<Smartphone className="w-6 h-6 text-blue-400" />} title="Mobile Apps" text="+4 Apps" />
        </div>
        <div className="hidden lg:block absolute top-3/4 left-[15%]">
          <InfoCard icon={<Briefcase className="w-6 h-6 text-blue-400" />} title="CRM System" text="+1 Project" />
        </div>
      </div>
    </section>
  );
};

const InfoCard = ({ icon, title, text }) => (
  <div className="bg-gray-900/80 backdrop-blur-md border border-gray-800 rounded-xl p-4 shadow-lg flex items-center gap-4 animate-float">
    {icon}
    <div>
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="text-gray-400 text-sm">{text}</p>
    </div>
  </div>
);

// --- 3. Stats Component ---

const Stats = () => {
  const stats = [
    { value: '10+', label: 'Web Projects' },
    { value: '4+', label: 'Android Apps' },
    { value: '1', label: 'CRM Project' },
    { value: '2025', label: 'Founded Year' },
  ];

  return (
    <section className="py-16 bg-gray-900 border-y border-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <span className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
                {stat.value}
              </span>
              <p className="mt-2 text-lg text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- 4. About Component ---

const About = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-4 inline-block">
            About AppDost
          </span>
          <SectionTitle>
            Your Trusted Partner for Complete Digital Transformation
          </SectionTitle>
          <SectionSubtitle>
            AppDost is your trusted partner for complete digital transformation. We are a dynamic, innovation-driven IT solutions provider specializing in turning visionary ideas into powerful, market-ready products.
          </SectionSubtitle>
        </div>
      </div>
    </section>
  );
};

// --- 5. Services Component ---

const Services = () => {
  const services = [
    {
      icon: <Layout className="w-10 h-10 text-blue-400" />,
      title: 'UI/UX Design',
      desc: 'Crafting intuitive, user-centric designs that guarantee exceptional user satisfaction and engagement.',
      features: ['User Research', 'Wireframing', 'Brand Identity']
    },
    {
      icon: <Code className="w-10 h-10 text-blue-400" />,
      title: 'Web Development',
      desc: 'Creating responsive, high-performance web applications using the latest frameworks and technologies.',
      features: ['Responsive Design', 'E-commerce Solutions', 'Progressive Web Apps']
    },
    {
      icon: <Smartphone className="w-10 h-10 text-blue-400" />,
      title: 'Mobile App Development',
      desc: 'Developing native and cross-platform mobile applications that users love on iOS, Android, or both.',
      features: ['Native & Hybrid Apps', 'Play Store Deployment', 'Maintenance & Support']
    },
    {
      icon: <Briefcase className="w-10 h-10 text-blue-400" />,
      title: 'CRM Software',
      desc: 'Comprehensive CRM solutions to manage customer relationships and boost productivity.',
      features: ['Custom Development', 'Integration Services', 'Training & Support']
    },
    {
      icon: <Cloud className="w-10 h-10 text-blue-400" />,
      title: 'Cloud Solutions',
      desc: 'Scalable cloud infrastructure and migration services for modern businesses.',
      features: ['AWS, Azure, GCP', 'Migration Services', 'Performance Tuning']
    },
    {
      icon: <Shield className="w-10 h-10 text-blue-400" />,
      title: 'Cybersecurity',
      desc: 'Protect your business with robust security solutions and best practices.',
      features: ['Security Audits', 'Penetration Testing', 'Compliance']
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-4 inline-block">
            Our Core Expertise
          </span>
          <SectionTitle>What We Do</SectionTitle>
          <SectionSubtitle>
            We deliver end-to-end IT solutions that drive business growth and digital transformation.
          </SectionSubtitle>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-gray-950 border border-gray-800 rounded-xl p-8 shadow-lg transition-all duration-300 hover:border-blue-700 hover:shadow-blue-900/50 hover:-translate-y-2"
            >
              <div className="mb-6 p-4 bg-gray-800 rounded-full w-20 h-20 flex items-center justify-center">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-gray-400 mb-6">{service.desc}</p>
              <ul className="space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- 6. Process Component ---

const Process = () => {
  const steps = [
    {
      title: 'Discovery & Planning',
      desc: 'We dive deep into your requirements, understand your business goals, analyze competitors, and create a comprehensive project roadmap.'
    },
    {
      title: 'Design & Prototype',
      desc: 'Our design team creates intuitive wireframes, stunning UI mockups, and interactive prototypes that bring your vision to life.'
    },
    {
      title: 'Development & Testing',
      desc: 'Expert developers write clean, scalable code while our QA team performs rigorous testing to ensure flawless functionality.'
    },
    {
      title: 'Deployment & Support',
      desc: 'We handle the complete deployment process and provide ongoing maintenance, updates, and 24/7 support.'
    },
  ];

  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-gray-950 to-gray-900"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SectionTitle>Our Development Process</SectionTitle>
          <SectionSubtitle>
            A proven methodology that ensures quality, efficiency, and client satisfaction.
          </SectionSubtitle>
        </div>
        
        <div className="relative max-w-3xl mx-auto">
          {/* The timeline */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gray-800 rounded-full -translate-x-1/2"></div>
          
          <div className="space-y-16">
            {steps.map((step, index) => (
              <div key={step.title} className="relative flex items-center md:items-start">
                {/* Numbered Circle */}
                <div className="absolute left-4 md:left-1/2 top-0 -translate-x-1/2 z-10 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-blue-900/50">
                  {index + 1}
                </div>
                
                {/* Card Content (Left/Right alternating on desktop) */}
                <div 
                  className={`w-full pl-16 md:pl-0 md:w-1/2 ${
                    index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:ml-auto md:text-left'
                  }`}
                >
                  <div className={`p-6 bg-gray-900 border border-gray-800 rounded-xl shadow-lg transition-all duration-300 hover:border-gray-700 hover:shadow-xl ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                    <p className="text-gray-400">{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};


// --- 7. WhyChooseUs Component ---

const WhyChooseUs = () => {
  const points = [
    { title: 'Complete Lifecycle Expertise', desc: 'From ideation to deployment and beyond.' },
    { title: 'Cutting-Edge Technology Stack', desc: 'We work with the latest tools and frameworks.' },
    { title: 'Agile Development Process', desc: 'Fast iterations, continuous feedback, rapid delivery.' },
    { title: 'Quality-First Approach', desc: 'Rigorous testing and code reviews ensure excellence.' },
    { title: 'Scalable Solutions', desc: 'Built to grow with your business.' },
    { title: 'Client-Centric Focus', desc: 'Your success is our top priority.' },
  ];

  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SectionTitle>Why Choose AppDost?</SectionTitle>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((point) => (
            <div key={point.title} className="bg-gray-900 p-6 rounded-xl border border-gray-800 flex gap-4 transition-all duration-300 hover:border-gray-700 hover:-translate-y-1">
              <div>
                <CheckCircle className="w-8 h-8 text-green-500 flex-shrink-0" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">{point.title}</h3>
                <p className="text-gray-400">{point.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- 8. CultureAndContact Component ---

const CultureAndContact = () => {
  const values = [
    'Innovation First: Encouraging creative problem-solving',
    'Collaborative Environment: Cross-functional teamwork',
    'Continuous Learning: Regular training & workshops',
    'Growth Mindset: Diverse projects & new technologies',
    'Work-Life Balance: Flexible arrangements',
    'Recognition & Rewards: Celebrating achievements',
  ];

  const contactInfo = [
    { icon: <Mail className="w-5 h-5 text-blue-400" />, label: 'Email:', value: 'contact@appdost.in' },
    { icon: <Mail className="w-5 h-5 text-blue-400" />, label: 'HR:', value: 'hr@appdost.in' },
    { icon: <Phone className="w-5 h-5 text-blue-400" />, label: 'Phone:', value: '+91 76350 75422' },
    { icon: <MapPin className="w-5 h-5 text-blue-400" />, label: 'Locations:', value: 'HQ-Patna, Motihari, Banka' },
  ];

  return (
    <section className="py-20 md:py-32 bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Work Culture */}
          <div className="bg-gray-950 border border-gray-800 rounded-xl p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-white mb-8">Work Culture & Values</h2>
            <p className="text-gray-400 mb-8">At AppDost, we believe in:</p>
            <ul className="space-y-5">
              {values.map((value, index) => (
                <li key={index} className="flex items-center gap-4">
                  <span className="w-8 h-8 rounded-full bg-blue-600/20 text-blue-300 flex items-center justify-center font-semibold text-sm">
                    {index + 1}
                  </span>
                  <span className="text-gray-300 text-lg">{value}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Get in Touch */}
          <div className="bg-blue-900/40 border border-blue-800 rounded-xl p-8 shadow-lg sticky top-24">
            <h2 className="text-3xl font-bold text-white mb-8">Get In Touch</h2>
            <ul className="space-y-6 mb-10">
              {contactInfo.map((item) => (
                <li key={item.label} className="flex gap-4">
                  <div className="flex-shrink-0">{item.icon}</div>
                  <div>
                    <span className="block text-sm text-blue-300">{item.label}</span>
                    <span className="block text-lg text-gray-100">{item.value}</span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row gap-4">
              <PrimaryButton className="w-full sm:w-auto">
                Join Our Team <ArrowRight className="w-5 h-5" />
              </PrimaryButton>
              <SecondaryButton className="w-full sm:w-auto">
                Start Your Project
              </SecondaryButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- 9. Projects Component ---

const ProjectCard = ({ title, desc, tags, imgGradient, href = "#" }) => (
  <div className="bg-gray-900 border border-gray-800 rounded-xl shadow-lg overflow-hidden flex flex-col transition-all duration-300 hover:border-gray-700 hover:shadow-xl hover:-translate-y-1">
    <div className={`h-48 flex items-center justify-center text-white text-2xl font-bold ${imgGradient}`}>
      {title}
    </div>
    <div className="p-6 grow flex flex-col">
      <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
      <p className="text-gray-400 mb-6 flex-grow">{desc}</p>
      <div className="flex flex-wrap gap-2 mb-6">
        {tags.map(tag => (
          <span key={tag} className="text-xs font-medium bg-gray-800 text-blue-300 px-3 py-1 rounded-full">
            {tag}
          </span>
        ))}
      </div>
      <SecondaryButton className="mt-auto w-full justify-center">
        {href.includes('github') ? <Github className="w-5 h-5" /> : null}
        {href.includes('play') ? <span>Play Store</span> : <span>View Website</span>}
        <ArrowRight className="w-5 h-5" />
      </SecondaryButton>
    </div>
  </div>
);

const Projects = () => {
  const featuredProjects = [
    { title: 'BEU Mate', desc: 'An AI-powered study companion for B.Tech students offering personalized learning and career guidance.', tags: ['React Native', 'Node.js', 'AI/ML'], imgGradient: 'bg-gradient-to-br from-blue-500 to-blue-800' },
    { title: 'Devskillquest', desc: 'An interactive learning platform designed for aspiring developers to master coding skills.', tags: ['React', 'TypeScript', 'PostgreSQL'], imgGradient: 'bg-gradient-to-br from-purple-500 to-purple-800' },
    { title: 'The Weddings Chapter', desc: 'A premium wedding planning platform connecting couples with top vendors, venues, and services.', tags: ['PHP', 'Laravel', 'MySQL'], imgGradient: 'bg-gradient-to-br from-pink-500 to-pink-800' },
  ];
  
  const openSourceProjects = [
    { title: 'DeepFake Detection', desc: 'Advanced deep learning model for detecting manipulated media using computer vision.', tags: ['AI/ML', 'Jupyter', 'Python'], imgGradient: 'bg-gradient-to-br from-indigo-500 to-indigo-800', href: 'github' },
    { title: 'NooBot', desc: 'Smart automation bot built with Python for task scheduling, data processing, and workflow automation.', tags: ['Python', 'Automation'], imgGradient: 'bg-gradient-to-br from-green-500 to-green-800', href: 'github' },
    { title: 'EduTools', desc: 'Collection of educational tools and utilities for students and teachers.', tags: ['HTML/CSS', 'Education'], imgGradient: 'bg-gradient-to-br from-red-500 to-red-800', href: 'github' },
  ];

  return (
    <section className="py-10 md:py-15">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SectionTitle>Our Featured Projects</SectionTitle>
          <SectionSubtitle>
            Real solutions for real businesses – explore our successful projects.
          </SectionSubtitle>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map(p => <ProjectCard key={p.title} {...p} />)}
        </div>
        
        <div className="text-center mt-20 mb-16">
          <SectionTitle>Open Source & Innovation</SectionTitle>
          <SectionSubtitle>
            Explore our contributions to AI, automation, and educational technology.
          </SectionSubtitle>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {openSourceProjects.map(p => <ProjectCard key={p.title} {...p} />)}
        </div>
      </div>
    </section>
  );
};

// --- 10. Technologies Component ---

const Technologies = () => {
  const techs = [
    { name: 'React', icon: <ReactIcon /> },
    { name: 'Node.js', icon: <NodeIcon /> },
    { name: 'Python', icon: <PythonIcon /> },
    { name: 'MongoDB', icon: <span className="text-3xl font-bold text-green-500">M</span> },
    { name: 'AWS', icon: <span className="text-3xl font-bold text-orange-500">AWS</span> },
    { name: 'Docker', icon: <span className="text-3xl font-bold text-blue-600">D</span> },
    { name: 'Kotlin', icon: <span className="text-3xl font-bold text-purple-500">K</span> },
    { name: 'TypeScript', icon: <span className="text-3xl font-bold text-blue-700">TS</span> },
  ];

  return (
    <section className="py-10 md:py-5 bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SectionTitle>Technologies We Master</SectionTitle>
          <SectionSubtitle>
            We leverage cutting-edge technologies to build robust, scalable, and innovative solutions.
          </SectionSubtitle>
        </div>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
          {techs.map(tech => (
            <div key={tech.name} className="flex flex-col items-center justify-center p-4 bg-gray-950 border border-gray-800 rounded-xl shadow-lg transition-all duration-300 hover:border-gray-700 hover:-translate-y-1">
              <div className="h-12 flex items-center justify-center mb-2">
                {tech.icon}
              </div>
              <p className="text-gray-300 font-medium">{tech.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- 11. Blog Component ---

const Blog = () => {
  return (
    <section className="py-10 md:py-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-4 inline-block">
            Latest Updates
          </span>
          <SectionTitle>Insights & Tech Articles</SectionTitle>
          <SectionSubtitle>
            Stay informed with our latest insights, tech trends, and industry expertise.
          </SectionSubtitle>
        </div>
        
        {/* Blog Card */}
        <div className="max-w-md mx-auto bg-gray-900 rounded-xl border border-gray-800 shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
          <div className="h-48 bg-linear-to-br from-blue-600 to-purple-700 flex items-center justify-center">
            <svg className="w-16 h-16 text-white/50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline>
            </svg>
          </div>
          <div className="p-6">
            <div className="flex justify-between items-center text-sm text-gray-400 mb-4">
              <span className="inline-block px-3 py-1 bg-blue-900/50 text-blue-300 rounded-full font-medium">
                Design
              </span>
              <span>12 min read</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-3">
              This account doesn't meet our policy...
            </h3>
            <p className="text-gray-400 mb-6">
              This account doesn't meet our policy guidelines. Disabled This account...
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-blue-400 font-semibold">
                  AD
                </span>
                <div>
                  <p className="font-semibold text-white">AppDost Team</p>
                  <p className="text-sm text-gray-500">Oct 12, 2025</p>
                </div>
              </div>
              <span className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-gray-700 transition-colors">
                <ArrowRight className="w-5 h-5" />
              </span>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          {/* <SecondaryButton>
            View All Articles <ArrowRight className="w-5 h-5" />
          </SecondaryButton> */}
        </div>
      </div>
    </section>
  );
};

// --- 12. CTA Component ---

const CTA = () => {
  return (
    <section className="py-10 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-linear-to-r from-blue-600 to-purple-700 rounded-xl shadow-2xl shadow-blue-900/40 p-12 md:p-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-10">
            Let's discuss how we can help transform your ideas into reality with cutting-edge technology and expert development.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button className="px-6 py-3 rounded-lg font-semibold bg-white text-blue-700 hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
              Get Free Consultation
            </button>
            <button className="px-6 py-3 rounded-lg font-semibold bg-transparent text-white border-2 border-white hover:bg-white/10 transition-all duration-300 transform hover:scale-105">
              View Our Services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- 13. Footer Component ---

const Footer = () => {
  const socialLinks = [
    { icon: <Linkedin className="w-5 h-5" />, href: '#' },
    { icon: <Twitter className="w-5 h-5" />, href: '#' },
    { icon: <Github className="w-5 h-5" />, href: '#' },
    { icon: <Instagram className="w-5 h-5" />, href: '#' },
  ];

  return (
    <footer className="bg-gray-950 border-t border-gray-800 pt-10 pb-4">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1: About */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              {/* Re-using SVG logo from Navbar */}
              <svg width="32" height="32" viewBox="0 0 132 132" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M66 0C102.467 0 132 29.5329 132 66C132 102.467 102.467 132 66 132C29.5329 132 0 102.467 0 66C0 29.5329 29.5329 0 66 0ZM66 120C96.3757 120 120 96.3757 120 66C120 35.6243 96.3757 12 66 12C35.6243 12 12 35.6243 12 66C12 96.3757 35.6243 120 66 120Z" fill="url(#paint0_linear_footer)"/>
                <path d="M84.4531 43.1903L63.0249 84.1565H42.3484L30.8242 63.48L42.3484 43.1903H63.4116L74.5491 63.48L84.4531 43.1903Z" fill="url(#paint1_linear_footer)"/>
                <path d="M101.176 63.48L90.0381 84.1565H69.3616L90.4248 43.1903H101.176V63.48Z" fill="url(#paint2_linear_footer)"/>
                <defs>
                  <linearGradient id="paint0_linear_footer" x1="66" y1="0" x2="66" y2="132" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#00B2FF"/><stop offset="1" stopColor="#006AFF"/>
                  </linearGradient>
                  <linearGradient id="paint1_linear_footer" x1="57.6387" y1="43.1903" x2="57.6387" y2="84.1565" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#00B2FF"/><stop offset="1" stopColor="#006AFF"/>
                  </linearGradient>
                  <linearGradient id="paint2_linear_footer" x1="85.2686" y1="43.1903" x2="85.2686" y2="84.1565" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#00B2FF"/><stop offset="1" stopColor="#006AFF"/>
                  </linearGradient>
                </defs>
              </svg>
              <span className="ml-3 text-xl font-bold text-white">AppDost</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Delivering innovative IT solutions since 2025. We transform ideas into powerful digital experiences with cutting-edge technology and expert craftsmanship.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all duration-300"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
          
          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Home</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Services</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Contact</a></li>
            </ul>
          </div>
          
          {/* Column 3: Our Services */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Our Services</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Web Development</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Android App Dev</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">UI/UX Design</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">CRM Software</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Cloud Solutions</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Cybersecurity</a></li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500">
          <p className="text-sm mb-4 md:mb-0">
            © 2025 AppDost - Complete IT Solution. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};


// --- Page Components ---

const HomePage = () => (
  <>
    <Hero />
    <Stats />
    <About />
    <Projects />
    <Process />
    <Services />
    <WhyChooseUs />
    <CultureAndContact />
    <Technologies />
    <Blog />
    <CTA />
  </>
);

const ServicesPage = () => (
  <>
    <PageHeader title="Our Services" subtitle="We deliver end-to-end IT solutions that drive business growth and digital transformation." />
    <Services />
  </>
);

const PortfolioPage = () => (
  <>
    <PageHeader title="Our Portfolio" subtitle="Real solutions for real businesses – explore our successful projects." />
    <Projects />
  </>
);

const CareersPage = () => {
  const jobOpenings = [
    { title: 'Frontend Developer (React)', location: 'Remote / Patna', type: 'Full-time' },
    { title: 'Backend Developer (Node.js)', location: 'Remote / Motihari', type: 'Full-time' },
    { title: 'UI/UX Designer', location: 'Remote', type: 'Contract' },
  ];
  return (
    <>
      <PageHeader title="Careers at AppDost" subtitle="Join our team of innovators, thinkers, and builders creating the future of technology." />
      <WhyChooseUs />
      <section className="py-20 md:py-32 bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle>Current Openings</SectionTitle>
          <SectionSubtitle>Find your next opportunity and grow with us.</SectionSubtitle>
          <div className="max-w-3xl mx-auto space-y-6">
            {jobOpenings.map(job => (
              <div key={job.title} className="bg-gray-950 border border-gray-800 rounded-xl p-6 flex flex-col md:flex-row justify-between items-center transition-all duration-300 hover:border-blue-700">
                <div className="text-left w-full md:w-auto">
                  <h3 className="text-2xl font-bold text-white mb-2">{job.title}</h3>
                  <div className="flex flex-col sm:flex-row sm:gap-x-4 gap-y-1 text-gray-400">
                    <span>{job.location}</span>
                    <span className="hidden sm:inline">&bull;</span>
                    <span>{job.type}</span>
                  </div>
                </div>
                <PrimaryButton className="mt-4 md:mt-0 w-full md:w-auto flex-shrink-0">
                  Apply Now <ArrowRight className="w-5 h-5" />
                </PrimaryButton>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

const BlogPage = () => (
  <>
    <PageHeader title="Insights & Tech Articles" subtitle="Stay informed with our latest insights, tech trends, and industry expertise." />
    <Blog />
    {/* You could map multiple <BlogCard> components here if we extracted it, but for now, this re-uses the Blog section */}
  </>
);

const ContactPage = () => (
  <>
    <PageHeader title="Contact Us" subtitle="We're here to help. Reach out to us for any inquiries or to start your next project." />
    <CultureAndContact />
  </>
);


// --- Main App Component ---

function App() {
  const [currentPage, setCurrentPage] = useState('Home');

  const renderPage = () => {
    switch (currentPage) {
      case 'Services':
        return <ServicesPage />;
      case 'Portfolio':
        return <PortfolioPage />;
      case 'Careers':
        return <CareersPage />;
      case 'Blog':
        return <BlogPage />;
      case 'Contact':
        return <ContactPage />;
      case 'Home':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="bg-gray-950 text-gray-100 font-sans antialiased">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;

