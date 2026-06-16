import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Portal from './pages/Portal';

// ─── Main Site ─────────────────────────────────────────────────────────────────

function MainSite() {
  const [activePage, setActivePage] = useState<'home' | 'services' | 'about' | 'contact'>('home');
  const navigate = useNavigate();

  useEffect(() => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#1a1a1a" rx="20"/><text x="50" y="70" font-family="Arial, sans-serif" font-size="50" font-weight="bold" fill="#ffffff" text-anchor="middle">SS</text></svg>`;
    const existingFavicons = document.querySelectorAll("link[rel*='icon']");
    existingFavicons.forEach(icon => icon.remove());
    const favicon = document.createElement('link');
    favicon.rel = 'icon';
    favicon.type = 'image/svg+xml';
    favicon.href = 'data:image/svg+xml,' + encodeURIComponent(svg);
    document.head.appendChild(favicon);
  }, []);

  return (
    <div className="min-h-screen bg-[#f5f5f0]">
      {/* Hero Card */}
      <div className="p-4 pb-0 md:p-6 md:pb-0">
        <div className="relative overflow-hidden rounded-[24px] bg-[#141414] min-h-[calc(100vh-48px)] md:min-h-[calc(100vh-48px)] flex flex-col">

          {/* Ambient glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-b from-purple-500/15 via-purple-400/5 to-transparent blur-3xl" />
          </div>

          {/* Navigation */}
          <nav className="relative z-10 flex items-center justify-between px-8 md:px-12 py-6">
            <button
              onClick={() => setActivePage('home')}
              className="text-white text-[20px] font-semibold tracking-tight hover:opacity-80 transition-opacity"
            >
              Sumner Solutions
            </button>

            <div className="hidden md:flex items-center gap-8">
              {(['home', 'services', 'about', 'contact'] as const).map((page) => (
                <button
                  key={page}
                  onClick={() => setActivePage(page)}
                  className={`text-[15px] capitalize transition-colors duration-200 ${
                    activePage === page ? 'text-white' : 'text-white/50 hover:text-white/80'
                  }`}
                >
                  {page === 'home' ? 'Home' : page.charAt(0).toUpperCase() + page.slice(1)}
                </button>
              ))}
            </div>

            <button
              onClick={() => navigate('/portal')}
              className="px-5 py-2.5 bg-white/10 backdrop-blur-sm text-white text-[14px] font-medium rounded-full border border-white/10 hover:bg-white/20 transition-all duration-200"
            >
              Client Login
            </button>
          </nav>

          {/* Page Content */}
          <div className="relative z-10 flex-1 flex items-center justify-center px-8 md:px-12 pb-12">
            {activePage === 'home' && <HomePage onNavigate={setActivePage} />}
            {activePage === 'services' && <ServicesPage />}
            {activePage === 'about' && <AboutPage />}
            {activePage === 'contact' && <ContactPage />}
          </div>

          {/* Mobile nav */}
          <div className="md:hidden relative z-10 flex justify-center gap-6 pb-6">
            {(['home', 'services', 'about', 'contact'] as const).map((page) => (
              <button
                key={page}
                onClick={() => setActivePage(page)}
                className={`text-[13px] capitalize transition-colors ${
                  activePage === page ? 'text-white' : 'text-white/40'
                }`}
              >
                {page}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-6 flex items-center justify-between max-w-7xl mx-auto">
        <p className="text-[13px] text-[#141414]/40">
          &copy; {new Date().getFullYear()} Sumner Solutions
        </p>
        <div className="flex gap-6">
          <a href="mailto:tyswenson34@gmail.com" className="text-[13px] text-[#141414]/40 hover:text-[#141414]/70 transition-colors">
            tyswenson34@gmail.com
          </a>
          <a href="tel:6153898338" className="text-[13px] text-[#141414]/40 hover:text-[#141414]/70 transition-colors">
            (615) 389-8338
          </a>
        </div>
      </div>
    </div>
  );
}

// ─── Home Page ─────────────────────────────────────────────────────────────────

function HomePage({ onNavigate }: { onNavigate: (page: 'contact') => void }) {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      window.location.href = `mailto:tyswenson34@gmail.com?subject=Inquiry from ${email}&body=Email: ${email}%0A%0AHi, I'd like to learn more about Sumner Solutions.`;
    }
  };

  return (
    <motion.div
      key="home"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="text-center max-w-3xl"
    >
      <h1 className="text-white text-[44px] md:text-[68px] lg:text-[80px] font-bold leading-[1.05] tracking-tight mb-6">
        Data-Driven Solutions for Local Business
      </h1>
      <p className="text-white/50 text-[17px] md:text-[19px] leading-relaxed mb-10 max-w-xl mx-auto">
        Retail expertise meets computer science. Helping Sumner County businesses cut costs, understand customers, and grow smarter.
      </p>

      {/* Email input pill */}
      <form onSubmit={handleSubmit} className="flex items-center max-w-md mx-auto bg-white/10 backdrop-blur-sm rounded-full border border-white/10 p-1.5 mb-12">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter Your Email"
          className="flex-1 bg-transparent text-white text-[15px] placeholder-white/30 px-5 py-2.5 focus:outline-none"
        />
        <button
          type="submit"
          className="px-6 py-2.5 bg-white/15 hover:bg-white/25 text-white text-[14px] font-medium rounded-full transition-all duration-200 whitespace-nowrap"
        >
          Get Started
        </button>
      </form>

      {/* Service pills */}
      <div className="flex flex-wrap justify-center gap-3">
        {['Data Analysis', 'Cost Reduction', 'Customer Insights', 'Automation'].map((s) => (
          <span
            key={s}
            className="px-4 py-2 rounded-full border border-white/10 text-white/40 text-[13px]"
          >
            {s}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

// ─── Services Page ─────────────────────────────────────────────────────────────

const services = [
  {
    title: 'Data Analysis & Reporting',
    description: 'Turn messy spreadsheets into clear, actionable insights with custom dashboards and reports.',
    icon: '01',
  },
  {
    title: 'Cost Reduction',
    description: 'Identify hidden waste in your supply chain, staffing, and operations.',
    icon: '02',
  },
  {
    title: 'Customer Insights',
    description: 'Understand buying patterns, improve retention, and target the right audience.',
    icon: '03',
  },
  {
    title: 'Robotics & Automation',
    description: 'Experimental automation solutions for retail — from inventory scanning to process optimization.',
    icon: '04',
  },
];

function ServicesPage() {
  return (
    <motion.div
      key="services"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl"
    >
      <h2 className="text-white text-[36px] md:text-[48px] font-bold tracking-tight text-center mb-4">
        Services
      </h2>
      <p className="text-white/40 text-[16px] text-center mb-12 max-w-lg mx-auto">
        Practical, results-driven consulting for locally-owned businesses.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="p-6 rounded-2xl border border-white/8 bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-300 group"
          >
            <span className="text-white/20 text-[13px] font-mono mb-3 block">{service.icon}</span>
            <h3 className="text-white text-[18px] font-semibold mb-2 group-hover:text-white/90 transition-colors">
              {service.title}
            </h3>
            <p className="text-white/40 text-[14px] leading-relaxed">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// ─── About Page ────────────────────────────────────────────────────────────────

function AboutPage() {
  return (
    <motion.div
      key="about"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-3xl"
    >
      <h2 className="text-white text-[36px] md:text-[48px] font-bold tracking-tight text-center mb-12">
        About
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          { label: '10+ Years', detail: 'Retail & Supply Chain' },
          { label: 'M.S. CS', detail: 'Data Mining & AI' },
          { label: 'B.S. SCM', detail: 'Operations & Logistics' },
        ].map((q) => (
          <div key={q.label} className="text-center p-6 rounded-2xl border border-white/8 bg-white/[0.03]">
            <p className="text-white text-[22px] font-bold mb-1">{q.label}</p>
            <p className="text-white/40 text-[13px]">{q.detail}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4 text-center max-w-xl mx-auto">
        <p className="text-white/60 text-[16px] leading-relaxed">
          I started Sumner Solutions because local businesses deserve the same data-driven
          advantages that enterprises have — without the enterprise price tag.
        </p>
        <p className="text-white/60 text-[16px] leading-relaxed">
          As a solo consultant, you work directly with me. No account managers, no bloated
          timelines. Just results.
        </p>
        <p className="text-white/30 text-[14px] mt-6">
          Don't pay until you're satisfied. That's the deal.
        </p>
      </div>
    </motion.div>
  );
}

// ─── Contact Page ──────────────────────────────────────────────────────────────

function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:tyswenson34@gmail.com?subject=Inquiry from ${name}&body=Name: ${name}%0AEmail: ${email}%0A%0A${encodeURIComponent(message)}`;
  };

  return (
    <motion.div
      key="contact"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md"
    >
      <h2 className="text-white text-[36px] md:text-[48px] font-bold tracking-tight text-center mb-4">
        Get in Touch
      </h2>
      <p className="text-white/40 text-[16px] text-center mb-10">
        Tell me about your business. Initial consultations are free.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="Your Name"
          className="w-full px-5 py-3.5 bg-white/[0.06] border border-white/10 rounded-xl text-white text-[15px] placeholder-white/25 focus:outline-none focus:border-white/25 transition-colors"
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="Email Address"
          className="w-full px-5 py-3.5 bg-white/[0.06] border border-white/10 rounded-xl text-white text-[15px] placeholder-white/25 focus:outline-none focus:border-white/25 transition-colors"
        />
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={3}
          placeholder="How can I help?"
          className="w-full px-5 py-3.5 bg-white/[0.06] border border-white/10 rounded-xl text-white text-[15px] placeholder-white/25 focus:outline-none focus:border-white/25 transition-colors resize-none"
        />
        <button
          type="submit"
          className="w-full py-3.5 bg-white text-[#141414] text-[15px] font-semibold rounded-xl hover:bg-white/90 transition-all duration-200"
        >
          Send Message
        </button>
      </form>
    </motion.div>
  );
}

// ─── App Router ────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainSite />} />
      <Route path="/portal" element={<Portal />} />
    </Routes>
  );
}
