/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { 
  Search, 
  MapPin, 
  Home, 
  DollarSign, 
  ChevronRight, 
  ChevronLeft, 
  Star, 
  Bed, 
  Bath, 
  Car, 
  Heart, 
  Bookmark, 
  Download, 
  Apple, 
  Play, 
  Monitor,
  Menu,
  X,
  Palette,
  ArrowRight,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Calendar,
  SlidersHorizontal,
  Check,
  Filter,
  Waves,
  Dumbbell,
  Flower2,
  Film,
  Wine,
  Trophy,
  Cpu,
  Trees,
  Tag,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- THEME SYSTEM ---

const THEMES = {
  LUXURY_GOLD: {
    name: 'Luxury Gold',
    bg: '#0A0F1E',
    bgCard: '#1A2035',
    bgNav: 'rgba(10, 15, 30, 0.8)',
    primary: '#C9A84C',
    primaryLight: '#E8C97A',
    text: '#FFFFFF',
    textMuted: '#8892A4',
    border: '#2A3250',
    gradient: 'linear-gradient(135deg, #0A0F1E, #1A2035)',
    buttonText: '#0A0F1E'
  },
  ROYAL_PURPLE: {
    name: 'Royal Purple',
    bg: '#0D0720',
    bgCard: '#1A1040',
    bgNav: 'rgba(13, 7, 32, 0.8)',
    primary: '#8B5CF6',
    primaryLight: '#A78BFA',
    text: '#FFFFFF',
    textMuted: '#94A3B8',
    border: '#2E1065',
    gradient: 'linear-gradient(135deg, #0D0720, #2D1B69, #1A1040)',
    buttonText: '#FFFFFF'
  },
  OCEAN_BLUE: {
    name: 'Ocean Blue',
    bg: '#020B18',
    bgCard: '#0A1929',
    bgNav: 'rgba(2, 11, 24, 0.8)',
    primary: '#0EA5E9',
    primaryLight: '#38BDF8',
    text: '#FFFFFF',
    textMuted: '#94A3B8',
    border: '#0F172A',
    gradient: 'linear-gradient(135deg, #020B18, #0A2540, #0A1929)',
    buttonText: '#FFFFFF'
  },
  EMERALD_GREEN: {
    name: 'Emerald Green',
    bg: '#021C0F',
    bgCard: '#052E16',
    bgNav: 'rgba(2, 28, 15, 0.8)',
    primary: '#10B981',
    primaryLight: '#34D399',
    text: '#FFFFFF',
    textMuted: '#94A3B8',
    border: '#064E3B',
    gradient: 'linear-gradient(135deg, #021C0F, #064E3B, #052E16)',
    buttonText: '#FFFFFF'
  },
  SUNSET_ORANGE: {
    name: 'Sunset Orange',
    bg: '#1A0A00',
    bgCard: '#2D1200',
    bgNav: 'rgba(26, 10, 0, 0.8)',
    primary: '#F97316',
    primaryLight: '#FB923C',
    text: '#FFFFFF',
    textMuted: '#94A3B8',
    border: '#431407',
    gradient: 'linear-gradient(135deg, #1A0A00, #431407, #2D1200)',
    buttonText: '#FFFFFF'
  },
  ARCTIC_WHITE: {
    name: 'Arctic White',
    bg: '#F8F9FF',
    bgCard: '#FFFFFF',
    bgNav: 'rgba(248, 249, 255, 0.8)',
    primary: '#1E40AF',
    primaryLight: '#3B82F6',
    text: '#0F172A',
    textMuted: '#64748B',
    border: '#E2E8F0',
    gradient: 'linear-gradient(135deg, #EEF2FF, #DBEAFE, #F8F9FF)',
    buttonText: '#FFFFFF'
  }
};

const ThemeContext = createContext({
  theme: THEMES.LUXURY_GOLD,
  setTheme: (theme: any) => {}
});

const useTheme = () => useContext(ThemeContext);

const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState(THEMES.LUXURY_GOLD);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--bg-primary', theme.bg);
    root.style.setProperty('--bg-card', theme.bgCard);
    root.style.setProperty('--gold', theme.primary);
    root.style.setProperty('--gold-light', theme.primaryLight);
    root.style.setProperty('--text-primary', theme.text);
    root.style.setProperty('--text-muted', theme.textMuted);
    root.style.setProperty('--border', theme.border);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// --- DUMMY DATA ---

const DUMMY_DATA = {
  properties: [
    { id: 1, title: 'Grand Royal Estate', location: 'Beverly Hills, CA', price: '$12,500,000', type: 'Villas', status: 'For Sale', beds: 6, baths: 8, cars: 4, agentName: 'Sarah Jenkins', agentAvatar: 'agent1', imageSeed: 'mansion1', amenities: ['Pool', 'Gym', 'Spa', 'Wine Cellar'], yearBuilt: 2025, sqft: 12000 },
    { id: 2, title: 'Modern Sky Penthouse', location: 'Manhattan, NY', price: '$8,200,000', type: 'Apartments', status: 'For Sale', beds: 3, baths: 4, cars: 2, agentName: 'Michael Ross', agentAvatar: 'agent2', imageSeed: 'penthouse1', amenities: ['Gym', 'Smart Home', 'Cinema'], yearBuilt: 2026, sqft: 4500 },
    { id: 3, title: 'Oceanfront Duplex', location: 'Miami Beach, FL', price: '$4,500,000', type: 'Duplex Houses', status: 'For Sale', beds: 4, baths: 5, cars: 3, agentName: 'Elena Gilbert', agentAvatar: 'agent3', imageSeed: 'beachhouse1', amenities: ['Pool', 'Private Garden', 'Smart Home'], yearBuilt: 2024, sqft: 3800 },
    { id: 4, title: 'Serene Garden Villa', location: 'Austin, TX', price: '$2,800,000', type: 'Villas', status: 'For Rent', beds: 5, baths: 4, cars: 2, agentName: 'David Miller', agentAvatar: 'agent4', imageSeed: 'villa2', amenities: ['Pool', 'Private Garden', 'Guest House'], yearBuilt: 2022, sqft: 5200 },
    { id: 5, title: 'Contemporary Loft', location: 'Chicago, IL', price: '$1,200,000', type: 'Apartments', status: 'For Rent', beds: 2, baths: 2, cars: 1, agentName: 'Jessica Alba', agentAvatar: 'agent5', imageSeed: 'loft1', amenities: ['Gym', 'Smart Home'], yearBuilt: 2025, sqft: 1800 },
    { id: 6, title: 'Mountain View Manor', location: 'Aspen, CO', price: '$15,000,000', type: 'Villas', status: 'For Sale', beds: 8, baths: 10, cars: 6, agentName: 'Robert King', agentAvatar: 'agent6', imageSeed: 'mountain1', amenities: ['Spa', 'Cinema', 'Wine Cellar', 'Tennis Court'], yearBuilt: 2018, sqft: 15000 },
    { id: 7, title: 'Urban Duplex Suite', location: 'Seattle, WA', price: '$3,100,000', type: 'Duplex Houses', status: 'For Sale', beds: 4, baths: 3, cars: 2, agentName: 'Linda Carter', agentAvatar: 'agent7', imageSeed: 'urban1', amenities: ['Smart Home', 'Private Garden'], yearBuilt: 2023, sqft: 3200 },
    { id: 8, title: 'Lakeside Retreat', location: 'Lake Tahoe, NV', price: '$6,700,000', type: 'Villas', status: 'For Sale', beds: 5, baths: 6, cars: 4, agentName: 'Tom Hardy', agentAvatar: 'agent8', imageSeed: 'lake1', amenities: ['Pool', 'Guest House', 'Wine Cellar'], yearBuilt: 2021, sqft: 6500 },
  ],
  testimonials: [
    { id: 1, quote: "Reallist helped us find our dream home in record time. Their attention to luxury detail is unmatched in the industry.", name: "Jonathan Sterling", role: "CEO, Sterling Tech", avatarSeed: "user1", rating: 5 },
    { id: 2, quote: "The most professional agency I've ever worked with. The theme of luxury is consistent from their website to their service.", name: "Victoria Beckham", role: "Fashion Designer", avatarSeed: "user2", rating: 5 },
    { id: 3, quote: "Selling our estate was a breeze with Reallist. Their marketing reach into the high-net-worth community is impressive.", name: "Marcus Aurelius", role: "Real Estate Investor", avatarSeed: "user3", rating: 5 },
  ],
  blogPosts: [
    { id: 1, title: 'The Future of Luxury Real Estate in 2026', category: 'Trends', date: 'March 15, 2026', imageSeed: 'blog1', authorName: 'Julian Thorne', authorSeed: 'author1' },
    { id: 2, title: 'How to Design Your Penthouse for Maximum Value', category: 'Design', date: 'March 10, 2026', imageSeed: 'blog2', authorName: 'Sophia Loren', authorSeed: 'author2' },
    { id: 3, title: 'Top 10 Emerging Luxury Markets Worldwide', category: 'Market', date: 'March 05, 2026', imageSeed: 'blog3', authorName: 'Arthur Dent', authorSeed: 'author3' },
    { id: 4, title: 'Sustainability Meets Luxury: Green Estates', category: 'Eco', date: 'March 01, 2026', imageSeed: 'blog4', authorName: 'Gaia Green', authorSeed: 'author4' },
  ],
  categories: [
    { name: 'Villas', count: 145, imageSeed: 'cat_villa' },
    { name: 'Apartments', count: 284, imageSeed: 'cat_apt' },
    { name: 'Duplex Houses', count: 92, imageSeed: 'cat_duplex' },
    { name: 'Office Spaces', count: 56, imageSeed: 'cat_office' },
  ],
  topPlaces: [
    { city: 'New York', count: 1240, imageSeed: 'nyc' },
    { city: 'Los Angeles', count: 850, imageSeed: 'la' },
    { city: 'Miami', count: 620, imageSeed: 'miami' },
    { city: 'London', count: 430, imageSeed: 'london' },
  ],
  stats: [
    { label: 'Total Agents', value: 893, icon: 'users' },
    { label: 'Total Sales', value: 1765, icon: 'shopping-bag' },
    { label: 'Total Projects', value: 846, icon: 'briefcase' },
    { label: 'Happy Customers', value: 7253, icon: 'smile' },
  ]
};

// --- UI PRIMITIVES ---

const SectionHeading = ({ title, subtitle }: { title: string, subtitle: string, key?: any }) => {
  const { theme } = useTheme();
  return (
    <div className="text-center mb-16 px-4">
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="italic font-serif text-lg mb-2" 
        style={{ color: theme.primary }}
      >
        {subtitle}
      </motion.p>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-4xl md:text-5xl font-serif font-bold relative inline-block pb-4"
      >
        {title}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-1" style={{ backgroundColor: theme.primary }}></div>
      </motion.h2>
    </div>
  );
};

const Badge = ({ text, color }: { text: string, color?: string, key?: any }) => {
  const { theme } = useTheme();
  return (
    <span 
      className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
      style={{ 
        backgroundColor: color || theme.primary, 
        color: theme.buttonText 
      }}
    >
      {text}
    </span>
  );
};

const GoldButton = ({ children, className = "", onClick }: { children: React.ReactNode, className?: string, onClick?: () => void }) => {
  const { theme } = useTheme();
  return (
    <motion.button
      whileHover={{ scale: 1.05, boxShadow: `0 0 20px ${theme.primary}44` }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`px-8 py-3 rounded-md font-bold transition-all duration-300 flex items-center justify-center gap-2 ${className}`}
      style={{ backgroundColor: theme.primary, color: theme.buttonText }}
    >
      {children}
    </motion.button>
  );
};

const OutlineButton = ({ children, className = "", onClick }: { children: React.ReactNode, className?: string, onClick?: () => void }) => {
  const { theme } = useTheme();
  return (
    <motion.button
      whileHover={{ scale: 1.05, backgroundColor: theme.primary, color: theme.buttonText }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`px-8 py-3 rounded-md font-bold border-2 transition-all duration-300 flex items-center justify-center gap-2 ${className}`}
      style={{ borderColor: theme.primary, color: theme.text }}
    >
      {children}
    </motion.button>
  );
};

const AgentAvatar = ({ name, avatarSeed, date }: { name: string, avatarSeed: string, date?: string, key?: any }) => {
  const { theme } = useTheme();
  return (
    <div className="flex items-center gap-3">
      <img 
        src={`https://picsum.photos/seed/${avatarSeed}/100/100`} 
        alt={name} 
        className="w-10 h-10 rounded-full object-cover border-2"
        style={{ borderColor: theme.primary }}
        referrerPolicy="no-referrer"
      />
      <div>
        <p className="text-sm font-bold" style={{ color: theme.text }}>{name}</p>
        {date && <p className="text-xs" style={{ color: theme.textMuted }}>{date}</p>}
      </div>
    </div>
  );
};

const PropertyMeta = ({ beds, baths, cars, yearBuilt, sqft }: { beds: number, baths: number, cars: number, yearBuilt?: number, sqft?: number, key?: any }) => {
  const { theme } = useTheme();
  return (
    <div className="flex flex-col gap-4 py-4 border-y" style={{ borderColor: theme.border }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Bed size={16} style={{ color: theme.primary }} />
            <span className="text-sm font-medium">{beds} Beds</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath size={16} style={{ color: theme.primary }} />
            <span className="text-sm font-medium">{baths} Baths</span>
          </div>
          <div className="flex items-center gap-1">
            <Car size={16} style={{ color: theme.primary }} />
            <span className="text-sm font-medium">{cars} Cars</span>
          </div>
        </div>
        {sqft && (
          <div className="flex items-center gap-1">
            <Monitor size={14} style={{ color: theme.primary }} />
            <span className="text-sm font-bold">{sqft.toLocaleString()} sqft</span>
          </div>
        )}
      </div>
      {yearBuilt && (
        <div className="flex items-center gap-1 opacity-60 text-xs">
          <Calendar size={12} style={{ color: theme.primary }} />
          <span>Built in {yearBuilt} • {new Date().getFullYear() - yearBuilt <= 1 ? 'Newly Built' : `${new Date().getFullYear() - yearBuilt} years old`}</span>
        </div>
      )}
    </div>
  );
};

const StarRating = ({ rating }: { rating: number, key?: any }) => {
  const { theme } = useTheme();
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star 
          key={i} 
          size={16} 
          fill={i < rating ? theme.primary : "transparent"} 
          style={{ color: theme.primary }} 
        />
      ))}
    </div>
  );
};

const NavLink = ({ href, children }: { href: string, children: React.ReactNode }) => {
  const { theme } = useTheme();
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <a 
      href={href} 
      className="relative py-2 font-medium transition-colors"
      style={{ color: theme.text }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
      <motion.div 
        initial={false}
        animate={{ width: isHovered ? '100%' : '0%' }}
        className="absolute bottom-0 left-0 h-0.5"
        style={{ backgroundColor: theme.primary }}
      />
    </a>
  );
};

const FilterTab = ({ active, label, onClick }: { active: boolean, label: string, onClick: () => void, key?: any }) => {
  const { theme } = useTheme();
  return (
    <button
      onClick={onClick}
      className={`px-6 py-2 rounded-full font-bold transition-all duration-300 ${active ? 'shadow-lg' : ''}`}
      style={{ 
        backgroundColor: active ? theme.primary : 'transparent',
        color: active ? theme.buttonText : theme.text,
        border: active ? 'none' : `1px solid ${theme.border}`
      }}
    >
      {label}
    </button>
  );
};

// --- LAYOUT COMPONENTS ---

const Navbar = () => {
  const { theme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'py-4 glass shadow-2xl' : 'py-8'}`}
      style={{ backgroundColor: scrolled ? theme.bgNav : 'transparent' }}
    >
      <div className="max-w-[1600px] mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center font-serif text-2xl font-bold" style={{ backgroundColor: theme.primary, color: theme.buttonText }}>R</div>
          <span className="text-2xl font-serif font-bold tracking-tighter" style={{ color: theme.text }}>REALLIST</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          <NavLink href="#home">Home</NavLink>
          <NavLink href="#properties">Properties</NavLink>
          <NavLink href="#collections">Collections</NavLink>
          <NavLink href="#places">Top Places</NavLink>
          <NavLink href="#blog">Blog</NavLink>
        </div>

        <div className="hidden lg:block">
          <GoldButton>Contact Agent</GoldButton>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{ color: theme.text }}
        >
          {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden"
            style={{ backgroundColor: theme.bgCard }}
          >
            <div className="flex flex-col p-6 gap-4">
              <a href="#home" className="text-xl font-medium" onClick={() => setMobileMenuOpen(false)}>Home</a>
              <a href="#properties" className="text-xl font-medium" onClick={() => setMobileMenuOpen(false)}>Properties</a>
              <a href="#collections" className="text-xl font-medium" onClick={() => setMobileMenuOpen(false)}>Collections</a>
              <a href="#places" className="text-xl font-medium" onClick={() => setMobileMenuOpen(false)}>Top Places</a>
              <a href="#blog" className="text-xl font-medium" onClick={() => setMobileMenuOpen(false)}>Blog</a>
              <GoldButton className="mt-4">Contact Agent</GoldButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  const { theme } = useTheme();
  return (
    <footer className="pt-20 pb-10 px-6 border-t" style={{ backgroundColor: theme.bg, borderColor: theme.border }}>
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div>
          <a href="#" className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center font-serif text-xl font-bold" style={{ backgroundColor: theme.primary, color: theme.buttonText }}>R</div>
            <span className="text-xl font-serif font-bold tracking-tighter" style={{ color: theme.text }}>REALLIST</span>
          </a>
          <p className="mb-6 leading-relaxed" style={{ color: theme.textMuted }}>
            The premier luxury real estate agency for discerning clients worldwide. We curate the world's most exceptional properties.
          </p>
          <div className="flex gap-4">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full flex items-center justify-center border transition-all hover:scale-110" style={{ borderColor: theme.border, color: theme.primary }}>
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xl font-serif font-bold mb-6" style={{ color: theme.text }}>Quick Links</h4>
          <ul className="flex flex-col gap-4" style={{ color: theme.textMuted }}>
            <li><a href="#" className="hover:text-[var(--gold)] transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-[var(--gold)] transition-colors">Our Services</a></li>
            <li><a href="#" className="hover:text-[var(--gold)] transition-colors">Latest Properties</a></li>
            <li><a href="#" className="hover:text-[var(--gold)] transition-colors">Contact Support</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-serif font-bold mb-6" style={{ color: theme.text }}>Contact Info</h4>
          <ul className="flex flex-col gap-4" style={{ color: theme.textMuted }}>
            <li className="flex items-center gap-3"><MapPin size={18} style={{ color: theme.primary }} /> 123 Luxury Way, Beverly Hills, CA</li>
            <li className="flex items-center gap-3"><Phone size={18} style={{ color: theme.primary }} /> +1 (555) 000- luxury</li>
            <li className="flex items-center gap-3"><Mail size={18} style={{ color: theme.primary }} /> contact@reallist.com</li>
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-serif font-bold mb-6" style={{ color: theme.text }}>Newsletter</h4>
          <p className="mb-4 text-sm" style={{ color: theme.textMuted }}>Subscribe to receive updates on new exclusive listings.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-transparent border px-4 py-2 rounded-md flex-1 focus:outline-none" 
              style={{ borderColor: theme.border, color: theme.text }}
            />
            <button className="p-2 rounded-md" style={{ backgroundColor: theme.primary, color: theme.buttonText }}>
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto pt-10 border-t flex flex-col md:flex-row items-center justify-between gap-6" style={{ borderColor: theme.border }}>
        <p className="text-sm" style={{ color: theme.textMuted }}>© 2026 Reallist Luxury Agency. All rights reserved.</p>
        <div className="flex gap-6 items-center opacity-50 grayscale">
          <i className="fa-brands fa-cc-visa text-3xl"></i>
          <i className="fa-brands fa-cc-mastercard text-3xl"></i>
          <i className="fa-brands fa-cc-apple-pay text-3xl"></i>
          <i className="fa-brands fa-cc-paypal text-3xl"></i>
        </div>
      </div>
    </footer>
  );
};

// --- SECTION COMPONENTS ---

const SearchBar = ({ onSearch }: { onSearch: (type: string, filters?: any) => void }) => {
  const { theme } = useTheme();
  const [location, setLocation] = useState('');
  const [type, setType] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Advanced filters state
  const [propertyStatus, setPropertyStatus] = useState('');
  const [bedrooms, setBedrooms] = useState('');
  const [bathrooms, setBathrooms] = useState('');
  const [propertyAge, setPropertyAge] = useState('');
  const [propertySize, setPropertySize] = useState('');
  const [amenities, setAmenities] = useState<string[]>([]);

  const suggestions = ['Beverly Hills, CA', 'Manhattan, NY', 'Miami Beach, FL', 'Aspen, CO', 'Lake Tahoe, NV'];
  const amenityOptions = [
    { name: 'Pool', icon: <Waves size={16} /> },
    { name: 'Gym', icon: <Dumbbell size={16} /> },
    { name: 'Spa', icon: <Flower2 size={16} /> },
    { name: 'Cinema', icon: <Film size={16} /> },
    { name: 'Wine Cellar', icon: <Wine size={16} /> },
    { name: 'Tennis Court', icon: <Trophy size={16} /> },
    { name: 'Smart Home', icon: <Cpu size={16} /> },
    { name: 'Private Garden', icon: <Trees size={16} /> },
    { name: 'Guest House', icon: <Home size={16} /> }
  ];

  const toggleAmenity = (amenity: string) => {
    setAmenities(prev => 
      prev.includes(amenity) ? prev.filter(a => a !== amenity) : [...prev, amenity]
    );
  };

  const handleSearchClick = () => {
    onSearch(type, {
      location,
      minPrice,
      maxPrice,
      bedrooms,
      bathrooms,
      propertyAge,
      propertySize,
      amenities,
      propertyStatus
    });
  };

  const resetFilters = () => {
    setBedrooms('');
    setBathrooms('');
    setPropertyAge('');
    setPropertySize('');
    setAmenities([]);
    setPropertyStatus('');
  };

  return (
    <div className="w-full max-w-5xl mx-auto glass p-4 md:p-8 rounded-2xl shadow-2xl relative z-10" style={{ backgroundColor: theme.bgNav }}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 items-end">
        <div className="relative">
          <label className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: theme.primary }}>Location</label>
          <div className="flex items-center gap-2 border-b pb-2" style={{ borderColor: theme.border }}>
            <MapPin size={18} style={{ color: theme.primary }} />
            <input 
              type="text" 
              placeholder="Where to?" 
              className="bg-transparent w-full focus:outline-none" 
              style={{ color: theme.text }}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            />
          </div>
          {showSuggestions && (
            <div className="absolute top-full left-0 w-full mt-2 rounded-lg shadow-xl overflow-hidden z-50" style={{ backgroundColor: theme.bgCard }}>
              {suggestions.map((s, i) => (
                <button 
                  key={i} 
                  className="w-full text-left px-4 py-2 hover:bg-white/10 transition-colors"
                  onClick={() => setLocation(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: theme.primary }}>Property Type</label>
          <div className="flex items-center gap-2 border-b pb-2" style={{ borderColor: theme.border }}>
            <Home size={18} style={{ color: theme.primary }} />
            <select 
              className="bg-transparent w-full focus:outline-none appearance-none" 
              style={{ color: theme.text }}
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="All" className="bg-slate-900">All Types</option>
              <option value="Villas" className="bg-slate-900">Villas</option>
              <option value="Apartments" className="bg-slate-900">Apartments</option>
              <option value="Duplex Houses" className="bg-slate-900">Duplex</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: theme.primary }}>Min Price</label>
          <div className="flex items-center gap-2 border-b pb-2" style={{ borderColor: theme.border }}>
            <DollarSign size={18} style={{ color: theme.primary }} />
            <select 
              className="bg-transparent w-full focus:outline-none appearance-none" 
              style={{ color: theme.text }}
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            >
              <option value="" className="bg-slate-900">No Min</option>
              <option value="1M" className="bg-slate-900">$1M</option>
              <option value="5M" className="bg-slate-900">$5M</option>
              <option value="10M" className="bg-slate-900">$10M</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-widest mb-2" style={{ color: theme.primary }}>Max Price</label>
          <div className="flex items-center gap-2 border-b pb-2" style={{ borderColor: theme.border }}>
            <DollarSign size={18} style={{ color: theme.primary }} />
            <select 
              className="bg-transparent w-full focus:outline-none appearance-none" 
              style={{ color: theme.text }}
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            >
              <option value="" className="bg-slate-900">No Max</option>
              <option value="10M" className="bg-slate-900">$10M</option>
              <option value="20M" className="bg-slate-900">$20M</option>
              <option value="50M" className="bg-slate-900">$50M</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <GoldButton className="w-full h-12" onClick={handleSearchClick}>
            <Search size={20} />
            <span>Search Now</span>
          </GoldButton>
          <button 
            onClick={() => setShowModal(true)}
            className="text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:opacity-80 transition-opacity"
            style={{ color: theme.primary }}
          >
            <Filter size={14} />
            <span>Advanced Filters</span>
          </button>
        </div>
      </div>

      {/* Advanced Filters Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl"
              style={{ backgroundColor: theme.bgCard }}
            >
              <div className="p-8 border-b flex items-center justify-between" style={{ borderColor: theme.border }}>
                <h3 className="text-2xl font-serif font-bold" style={{ color: theme.text }}>Advanced Filters</h3>
                <button 
                  onClick={() => setShowModal(false)}
                  className="p-2 rounded-full hover:bg-white/10 transition-colors"
                  style={{ color: theme.textMuted }}
                >
                  <X size={24} />
                </button>
              </div>

              <div className="p-8 max-h-[70vh] overflow-y-auto no-scrollbar">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest mb-4" style={{ color: theme.primary }}>Property Status</label>
                      <div className="flex items-center gap-2 border-b pb-2" style={{ borderColor: theme.border }}>
                        <Tag size={18} style={{ color: theme.primary }} />
                        <select 
                          className="bg-transparent w-full focus:outline-none appearance-none" 
                          style={{ color: theme.text }}
                          value={propertyStatus}
                          onChange={(e) => setPropertyStatus(e.target.value)}
                        >
                          <option value="" className="bg-slate-900">Any Status</option>
                          <option value="For Sale" className="bg-slate-900">For Sale</option>
                          <option value="For Rent" className="bg-slate-900">For Rent</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest mb-4" style={{ color: theme.primary }}>Bedrooms & Bathrooms</label>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center gap-2 border-b pb-2" style={{ borderColor: theme.border }}>
                          <Bed size={18} style={{ color: theme.primary }} />
                          <select 
                            className="bg-transparent w-full focus:outline-none appearance-none" 
                            style={{ color: theme.text }}
                            value={bedrooms}
                            onChange={(e) => setBedrooms(e.target.value)}
                          >
                            <option value="" className="bg-slate-900">Beds</option>
                            <option value="1" className="bg-slate-900">1+</option>
                            <option value="2" className="bg-slate-900">2+</option>
                            <option value="3" className="bg-slate-900">3+</option>
                            <option value="4" className="bg-slate-900">4+</option>
                            <option value="5" className="bg-slate-900">5+</option>
                          </select>
                        </div>
                        <div className="flex items-center gap-2 border-b pb-2" style={{ borderColor: theme.border }}>
                          <Bath size={18} style={{ color: theme.primary }} />
                          <select 
                            className="bg-transparent w-full focus:outline-none appearance-none" 
                            style={{ color: theme.text }}
                            value={bathrooms}
                            onChange={(e) => setBathrooms(e.target.value)}
                          >
                            <option value="" className="bg-slate-900">Baths</option>
                            <option value="1" className="bg-slate-900">1+</option>
                            <option value="2" className="bg-slate-900">2+</option>
                            <option value="3" className="bg-slate-900">3+</option>
                            <option value="4" className="bg-slate-900">4+</option>
                            <option value="5" className="bg-slate-900">5+</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest mb-4" style={{ color: theme.primary }}>Property Age</label>
                      <div className="flex items-center gap-2 border-b pb-2" style={{ borderColor: theme.border }}>
                        <Calendar size={18} style={{ color: theme.primary }} />
                        <select 
                          className="bg-transparent w-full focus:outline-none appearance-none" 
                          style={{ color: theme.text }}
                          value={propertyAge}
                          onChange={(e) => setPropertyAge(e.target.value)}
                        >
                          <option value="" className="bg-slate-900">Any Age</option>
                          <option value="new" className="bg-slate-900">Newly Built</option>
                          <option value="1-5" className="bg-slate-900">1-5 Years</option>
                          <option value="5-10" className="bg-slate-900">5-10 Years</option>
                          <option value="10+" className="bg-slate-900">10+ Years</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest mb-4" style={{ color: theme.primary }}>Property Size</label>
                      <div className="flex items-center gap-2 border-b pb-2" style={{ borderColor: theme.border }}>
                        <Monitor size={18} style={{ color: theme.primary }} />
                        <select 
                          className="bg-transparent w-full focus:outline-none appearance-none" 
                          style={{ color: theme.text }}
                          value={propertySize}
                          onChange={(e) => setPropertySize(e.target.value)}
                        >
                          <option value="" className="bg-slate-900">Any Size</option>
                          <option value="1000" className="bg-slate-900">1000+ sqft</option>
                          <option value="2000" className="bg-slate-900">2000+ sqft</option>
                          <option value="5000" className="bg-slate-900">5000+ sqft</option>
                          <option value="10000" className="bg-slate-900">10000+ sqft</option>
                        </select>
                      </div>
                    </div>
                  </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest mb-6" style={{ color: theme.primary }}>Luxury Amenities</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {amenityOptions.map((amenity) => {
                      const isSelected = amenities.includes(amenity.name);
                      return (
                        <button 
                          key={amenity.name}
                          onClick={() => toggleAmenity(amenity.name)}
                          className="flex items-center justify-between p-4 rounded-xl border transition-all duration-300 group hover:scale-[1.02]"
                          style={{ 
                            borderColor: isSelected ? theme.primary : theme.border,
                            backgroundColor: isSelected ? `${theme.primary}10` : 'transparent'
                          }}
                        >
                          <div className="flex items-center gap-3">
                            <span style={{ color: isSelected ? theme.primary : theme.textMuted }}>
                              {amenity.icon}
                            </span>
                            <span 
                              className="text-sm font-medium transition-colors duration-300"
                              style={{ color: isSelected ? theme.text : theme.textMuted }}
                            >
                              {amenity.name}
                            </span>
                          </div>
                          <div 
                            className="w-5 h-5 rounded-full border flex items-center justify-center transition-all duration-300"
                            style={{ 
                              borderColor: isSelected ? theme.primary : theme.border,
                              backgroundColor: isSelected ? theme.primary : 'transparent'
                            }}
                          >
                            {isSelected && <Check size={12} style={{ color: theme.buttonText }} />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="p-8 border-t flex items-center justify-between" style={{ borderColor: theme.border }}>
                <button 
                  onClick={resetFilters}
                  className="text-xs font-bold uppercase tracking-widest hover:underline"
                  style={{ color: theme.textMuted }}
                >
                  Reset All
                </button>
                <GoldButton className="px-10" onClick={() => setShowModal(false)}>
                  Apply Filters
                </GoldButton>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const StatCounter = ({ label, value, icon }: { label: string, value: number, icon: string, key?: any }) => {
  const { theme } = useTheme();
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 2000;
          const increment = value / (duration / 16);
          const timer = setInterval(() => {
            start += increment;
            if (start >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-serif font-bold mb-2" style={{ color: theme.primary }}>
        {count.toLocaleString()}+
      </div>
      <p className="text-sm uppercase tracking-widest font-bold" style={{ color: theme.textMuted }}>{label}</p>
    </div>
  );
};

const StatsRow = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-16 max-w-5xl mx-auto">
      {DUMMY_DATA.stats.map((stat, i) => (
        <StatCounter key={i} label={stat.label} value={stat.value} icon={stat.icon} />
      ))}
    </div>
  );
};

const HeroSection = ({ onSearch }: { onSearch: (type: string, filters?: any) => void }) => {
  const { theme } = useTheme();
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 px-6 overflow-hidden">
      {/* Background with gradient overlay */}
      <div 
        className="absolute top-0 left-0 w-full h-full z-0"
        style={{ 
          backgroundImage: `url('https://picsum.photos/seed/luxury_hero/1920/1080?blur=2')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0" style={{ background: theme.gradient, opacity: 0.85 }}></div>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto mb-16">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="italic font-serif text-xl md:text-2xl mb-4" 
          style={{ color: theme.primary }}
        >
          Exclusive Luxury Properties
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold leading-tight mb-8"
        >
          Discover Your <span style={{ color: theme.primary }}>Dream</span> Estate
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          style={{ color: theme.textMuted }}
        >
          We provide a curated selection of the world's most prestigious residences, from Manhattan penthouses to Mediterranean villas.
        </motion.p>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
        className="w-full"
      >
        <SearchBar onSearch={onSearch} />
        <StatsRow />
      </motion.div>
    </section>
  );
};

const CategoryCard = ({ name, count, imageSeed }: { name: string, count: number, imageSeed: string, key?: any }) => {
  const { theme } = useTheme();
  return (
    <motion.div 
      whileHover={{ y: -10, ring: `2px solid ${theme.primary}` }}
      className="relative group rounded-2xl overflow-hidden cursor-pointer h-80"
      style={{ backgroundColor: theme.bgCard }}
    >
      <img 
        src={`https://picsum.photos/seed/${imageSeed}/600/800`} 
        alt={name} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8">
        <Badge text={`${count} Properties`} />
        <h3 className="text-2xl font-serif font-bold mt-2 text-white">{name}</h3>
      </div>
    </motion.div>
  );
};

const CategoriesSection = () => {
  return (
    <section className="py-24 px-6 max-w-[1600px] mx-auto">
      <SectionHeading title="Browse by Category" subtitle="Find Your Style" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {DUMMY_DATA.categories.map((cat, i) => (
          <CategoryCard key={i} name={cat.name} count={cat.count} imageSeed={cat.imageSeed} />
        ))}
      </div>
    </section>
  );
};

const PropertyCard = ({ property }: { property: any, key?: any }) => {
  const { theme } = useTheme();
  return (
    <motion.div 
      whileHover={{ y: -10, boxShadow: `0 20px 40px rgba(0,0,0,0.4)`, borderColor: theme.primary }}
      className="rounded-2xl overflow-hidden border transition-all duration-300 w-full"
      style={{ backgroundColor: theme.bgCard, borderColor: theme.border }}
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={`https://picsum.photos/seed/${property.imageSeed}/800/600`} 
          alt={property.title} 
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <Badge text={property.status} />
          {new Date().getFullYear() - property.yearBuilt <= 1 && (
            <Badge text="Newly Built" color={theme.primary} />
          )}
        </div>
        <button className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:text-red-500 transition-colors">
          <Heart size={20} />
        </button>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-serif font-bold" style={{ color: theme.text }}>{property.title}</h3>
          <span className="text-lg font-bold" style={{ color: theme.primary }}>{property.price}</span>
        </div>
        <div className="flex items-center gap-1 mb-4" style={{ color: theme.textMuted }}>
          <MapPin size={14} />
          <span className="text-xs uppercase tracking-wider">{property.location}</span>
        </div>
        
        <PropertyMeta beds={property.beds} baths={property.baths} cars={property.cars} yearBuilt={property.yearBuilt} sqft={property.sqft} />
        
        <div className="mt-6 flex items-center justify-between">
          <AgentAvatar name={property.agentName} avatarSeed={property.agentAvatar} />
          <button className="w-8 h-8 rounded-full flex items-center justify-center border hover:bg-white/10 transition-colors" style={{ borderColor: theme.border }}>
            <Bookmark size={14} style={{ color: theme.textMuted }} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const LatestProperties = ({ filterType, advancedFilters }: { filterType: string, advancedFilters?: any }) => {
  const { theme } = useTheme();

  const filtered = DUMMY_DATA.properties.filter(p => {
    // Type Filter
    if (filterType !== 'All' && p.type !== filterType) return false;

    // Advanced Filters
    if (advancedFilters) {
      const { location, minPrice, maxPrice, bedrooms, bathrooms, propertyAge, propertySize, amenities, propertyStatus } = advancedFilters;

      // Status
      if (propertyStatus && p.status !== propertyStatus) return false;

      // Location
      if (location && !p.location.toLowerCase().includes(location.toLowerCase())) return false;

      // Price
      const pPrice = parseInt(p.price.replace(/[^0-9]/g, ''));
      if (minPrice) {
        const min = parseInt(minPrice.replace(/[^0-9]/g, '')) * 1000000;
        if (pPrice < min) return false;
      }
      if (maxPrice) {
        const max = parseInt(maxPrice.replace(/[^0-9]/g, '')) * 1000000;
        if (pPrice > max) return false;
      }

      // Bedrooms
      if (bedrooms && p.beds < parseInt(bedrooms)) return false;

      // Bathrooms
      if (bathrooms && p.baths < parseInt(bathrooms)) return false;

      // Property Age
      if (propertyAge) {
        const currentYear = new Date().getFullYear();
        const age = currentYear - p.yearBuilt;
        if (propertyAge === 'new' && age > 1) return false;
        if (propertyAge === '1-5' && (age < 1 || age > 5)) return false;
        if (propertyAge === '5-10' && (age < 5 || age > 10)) return false;
        if (propertyAge === '10+' && age < 10) return false;
      }

      // Property Size
      if (propertySize && p.sqft < parseInt(propertySize)) return false;

      // Amenities
      if (amenities && amenities.length > 0) {
        if (!amenities.every((a: string) => p.amenities?.includes(a))) return false;
      }
    }

    return true;
  }).slice(0, 4);

  return (
    <section id="properties" className="py-24 px-6 overflow-hidden">
      <div className="max-w-[1600px] mx-auto">
        <SectionHeading title="Latest Exclusive Listings" subtitle="Newly Added" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filtered.length > 0 ? (
            filtered.map((p) => <PropertyCard key={p.id} property={p} />)
          ) : (
            <div className="col-span-full text-center py-20 text-xl italic opacity-50">No properties found for this category.</div>
          )}
        </div>
      </div>
    </section>
  );
};

const FeaturedProperties = ({ filterType, advancedFilters }: { filterType?: string, advancedFilters?: any }) => {
  const { theme } = useTheme();

  const filtered = DUMMY_DATA.properties.filter(p => {
    // Type Filter
    if (filterType && filterType !== 'All' && p.type !== filterType) return false;

    // Advanced Filters
    if (advancedFilters) {
      const { location, minPrice, maxPrice, bedrooms, bathrooms, propertyAge, propertySize, amenities, propertyStatus } = advancedFilters;

      // Status
      if (propertyStatus && p.status !== propertyStatus) return false;

      // Location
      if (location && !p.location.toLowerCase().includes(location.toLowerCase())) return false;

      // Price
      const pPrice = parseInt(p.price.replace(/[^0-9]/g, ''));
      if (minPrice) {
        const min = parseInt(minPrice.replace(/[^0-9]/g, '')) * 1000000;
        if (pPrice < min) return false;
      }
      if (maxPrice) {
        const max = parseInt(maxPrice.replace(/[^0-9]/g, '')) * 1000000;
        if (pPrice > max) return false;
      }

      // Bedrooms
      if (bedrooms && p.beds < parseInt(bedrooms)) return false;

      // Bathrooms
      if (bathrooms && p.baths < parseInt(bathrooms)) return false;

      // Property Age
      if (propertyAge) {
        const currentYear = new Date().getFullYear();
        const age = currentYear - p.yearBuilt;
        if (propertyAge === 'new' && age > 1) return false;
        if (propertyAge === '1-5' && (age < 1 || age > 5)) return false;
        if (propertyAge === '5-10' && (age < 5 || age > 10)) return false;
        if (propertyAge === '10+' && age < 10) return false;
      }

      // Property Size
      if (propertySize && p.sqft < parseInt(propertySize)) return false;

      // Amenities
      if (amenities && amenities.length > 0) {
        if (!amenities.every((a: string) => p.amenities?.includes(a))) return false;
      }
    }

    return true;
  }).slice(4, 8);

  return (
    <section className="py-24 px-6 overflow-hidden" style={{ backgroundColor: 'rgba(0,0,0,0.2)' }}>
      <div className="max-w-[1600px] mx-auto">
        <SectionHeading title="Featured Luxury Estates" subtitle="Handpicked for You" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filtered.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      </div>
    </section>
  );
};

const StatsBanner = () => {
  const { theme } = useTheme();
  return (
    <section className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 z-0" style={{ background: theme.gradient, opacity: 0.9 }}></div>
      <div className="max-w-[1600px] mx-auto relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-12">
        {DUMMY_DATA.stats.map((stat, i) => (
          <StatCounter key={i} label={stat.label} value={stat.value} icon={stat.icon} />
        ))}
      </div>
    </section>
  );
};

const CollectionCard = ({ property }: { property: any, key?: any }) => {
  const { theme } = useTheme();
  return (
    <motion.div 
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative group rounded-2xl overflow-hidden h-96"
    >
      <img 
        src={`https://picsum.photos/seed/${property.imageSeed}/800/1000`} 
        alt={property.title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-2xl font-serif font-bold text-white">{property.title}</h3>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:text-red-500 transition-colors">
              <Heart size={18} />
            </button>
            <button className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:text-blue-400 transition-colors">
              <Bookmark size={18} />
            </button>
          </div>
        </div>
        <p className="text-sm text-white/80 mb-4 flex items-center gap-1"><MapPin size={14} /> {property.location}</p>
        <GoldButton className="w-full">View Details</GoldButton>
      </div>
    </motion.div>
  );
};

const BestCollections = () => {
  const [activeTab, setActiveTab] = useState('All');
  const tabs = ['All', 'Villas', 'Apartments', 'Duplex Houses'];
  
  const filtered = activeTab === 'All' 
    ? DUMMY_DATA.properties 
    : DUMMY_DATA.properties.filter(p => p.type === activeTab);

  return (
    <section id="collections" className="py-24 px-6 max-w-[1600px] mx-auto">
      <SectionHeading title="Our Best Collections" subtitle="Curated Selection" />
      
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {tabs.map((tab) => (
          <FilterTab 
            key={tab} 
            label={tab} 
            active={activeTab === tab} 
            onClick={() => setActiveTab(tab)} 
          />
        ))}
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence>
          {filtered.map((p) => (
            <CollectionCard key={p.id} property={p} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

const TestimonialSlide = ({ testimonial }: { testimonial: any, key?: any }) => {
  const { theme } = useTheme();
  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="text-center max-w-3xl mx-auto"
    >
      <div className="mb-8 flex justify-center">
        <StarRating rating={testimonial.rating} />
      </div>
      <blockquote className="text-2xl md:text-3xl font-serif italic leading-relaxed mb-10" style={{ color: theme.text }}>
        "{testimonial.quote}"
      </blockquote>
      <div className="flex flex-col items-center">
        <img 
          src={`https://picsum.photos/seed/${testimonial.avatarSeed}/150/150`} 
          alt={testimonial.name} 
          className="w-20 h-20 rounded-full object-cover border-4 mb-4"
          style={{ borderColor: theme.primary }}
          referrerPolicy="no-referrer"
        />
        <h4 className="text-xl font-bold" style={{ color: theme.text }}>{testimonial.name}</h4>
        <p className="text-sm uppercase tracking-widest" style={{ color: theme.textMuted }}>{testimonial.role}</p>
      </div>
    </motion.div>
  );
};

const TestimonialsSection = () => {
  const { theme } = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % DUMMY_DATA.testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20" style={{ background: `radial-gradient(circle at center, ${theme.primary}44, transparent 70%)` }}></div>
      <div className="max-w-[1600px] mx-auto relative z-10">
        <AnimatePresence mode="wait">
          <TestimonialSlide key={currentIndex} testimonial={DUMMY_DATA.testimonials[currentIndex]} />
        </AnimatePresence>
        
        <div className="flex justify-center gap-4 mt-12">
          <button 
            onClick={() => setCurrentIndex((prev) => (prev - 1 + DUMMY_DATA.testimonials.length) % DUMMY_DATA.testimonials.length)}
            className="w-12 h-12 rounded-full border flex items-center justify-center hover:bg-white/10 transition-colors"
            style={{ borderColor: theme.border, color: theme.primary }}
          >
            <ChevronLeft size={24} />
          </button>
          <div className="flex items-center gap-2">
            {DUMMY_DATA.testimonials.map((_, i) => (
              <button 
                key={i} 
                onClick={() => setCurrentIndex(i)}
                className="w-3 h-3 rounded-full transition-all duration-300"
                style={{ 
                  backgroundColor: i === currentIndex ? theme.primary : theme.border,
                  width: i === currentIndex ? '24px' : '12px'
                }}
              />
            ))}
          </div>
          <button 
            onClick={() => setCurrentIndex((prev) => (prev + 1) % DUMMY_DATA.testimonials.length)}
            className="w-12 h-12 rounded-full border flex items-center justify-center hover:bg-white/10 transition-colors"
            style={{ borderColor: theme.border, color: theme.primary }}
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

const PlaceTile = ({ city, count, imageSeed }: { city: string, count: number, imageSeed: string, key?: any }) => {
  const { theme } = useTheme();
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="relative group rounded-3xl overflow-hidden h-64 cursor-pointer"
    >
      <img 
        src={`https://picsum.photos/seed/${imageSeed}/800/600`} 
        alt={city} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500 flex flex-col items-center justify-center">
        <h3 className="text-3xl font-serif font-bold text-white mb-2">{city}</h3>
        <Badge text={`${count} Listings`} />
      </div>
    </motion.div>
  );
};

const TopListingPlaces = () => {
  return (
    <section id="places" className="py-24 px-6 max-w-[1600px] mx-auto">
      <SectionHeading title="Top Listing Places" subtitle="Global Reach" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {DUMMY_DATA.topPlaces.map((place, i) => (
          <PlaceTile key={i} city={place.city} count={place.count} imageSeed={place.imageSeed} />
        ))}
      </div>
    </section>
  );
};

const StoreButton = ({ type }: { type: 'apple' | 'google' | 'windows' }) => {
  const { theme } = useTheme();
  const icons = {
    apple: <Apple size={24} />,
    google: <Play size={24} />,
    windows: <Monitor size={24} />
  };
  const labels = {
    apple: { top: 'Download on the', main: 'App Store' },
    google: { top: 'Get it on', main: 'Google Play' },
    windows: { top: 'Download for', main: 'Windows' }
  };

  return (
    <motion.button 
      whileHover={{ scale: 1.05, backgroundColor: theme.primary, color: theme.buttonText }}
      className="flex items-center gap-3 px-6 py-3 rounded-xl border transition-all duration-300"
      style={{ borderColor: theme.border, color: theme.text }}
    >
      {icons[type]}
      <div className="text-left">
        <p className="text-[10px] uppercase tracking-widest leading-none">{labels[type].top}</p>
        <p className="text-lg font-bold leading-none mt-1">{labels[type].main}</p>
      </div>
    </motion.button>
  );
};

const AppDownload = () => {
  const { theme } = useTheme();
  return (
    <section className="py-24 px-6 max-w-[1600px] mx-auto">
      <div className="rounded-[40px] overflow-hidden relative p-12 md:p-20 flex flex-col lg:flex-row items-center gap-12" style={{ backgroundColor: theme.bgCard }}>
        <div className="flex-1 text-center lg:text-left">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">Take Your Luxury Search <span style={{ color: theme.primary }}>Anywhere</span></h2>
          <p className="text-lg mb-10 leading-relaxed" style={{ color: theme.textMuted }}>
            Download the Reallist mobile app to browse exclusive listings, schedule private viewings, and contact agents instantly from your pocket.
          </p>
          <div className="flex flex-wrap justify-center lg:justify-start gap-4">
            <StoreButton type="apple" />
            <StoreButton type="google" />
            <StoreButton type="windows" />
          </div>
        </div>
        <div className="flex-1 relative">
          <motion.img 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            src="https://picsum.photos/seed/mobile_app/600/800" 
            alt="App Mockup" 
            className="w-full max-w-md mx-auto rounded-3xl shadow-2xl border-8"
            style={{ borderColor: theme.border }}
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full flex items-center justify-center glass" style={{ backgroundColor: theme.primary }}>
            <Download size={48} style={{ color: theme.buttonText }} />
          </div>
        </div>
      </div>
    </section>
  );
};

const BlogCard = ({ post }: { post: any, key?: any }) => {
  const { theme } = useTheme();
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="rounded-2xl overflow-hidden border group"
      style={{ backgroundColor: theme.bgCard, borderColor: theme.border }}
    >
      <div className="relative h-60 overflow-hidden">
        <img 
          src={`https://picsum.photos/seed/${post.imageSeed}/800/600`} 
          alt={post.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <Badge text={post.category} />
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-4 text-sm" style={{ color: theme.textMuted }}>
          <Calendar size={14} style={{ color: theme.primary }} />
          <span>{post.date}</span>
        </div>
        <h3 className="text-2xl font-serif font-bold mb-6 hover:text-[var(--gold)] transition-colors cursor-pointer leading-tight" style={{ color: theme.text }}>
          {post.title}
        </h3>
        <div className="flex items-center justify-between pt-6 border-t" style={{ borderColor: theme.border }}>
          <div className="flex items-center gap-3">
            <img 
              src={`https://picsum.photos/seed/${post.authorSeed}/100/100`} 
              alt={post.authorName} 
              className="w-8 h-8 rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
            <span className="text-sm font-medium" style={{ color: theme.text }}>{post.authorName}</span>
          </div>
          <button className="flex items-center gap-1 text-sm font-bold uppercase tracking-widest" style={{ color: theme.primary }}>
            Read More <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const RecentPosts = () => {
  return (
    <section id="blog" className="py-24 px-6 max-w-[1600px] mx-auto">
      <SectionHeading title="Recent News & Articles" subtitle="Stay Informed" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {DUMMY_DATA.blogPosts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
};

// --- THEME CHANGER WIDGET ---

const ThemeChanger = () => {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-[100]" ref={panelRef}>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-20 right-0 p-6 rounded-3xl shadow-2xl glass border w-64"
            style={{ backgroundColor: theme.bgNav, borderColor: theme.border }}
          >
            <h4 className="text-lg font-serif font-bold mb-4 text-center">Select Theme</h4>
            <div className="grid grid-cols-3 gap-4">
              {Object.entries(THEMES).map(([key, t]) => (
                <button
                  key={key}
                  onClick={() => {
                    setTheme(t);
                    setIsOpen(false);
                  }}
                  className="group relative flex flex-col items-center gap-2"
                >
                  <div 
                    className={`w-12 h-12 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${theme.name === t.name ? 'scale-110' : 'hover:scale-105'}`}
                    style={{ 
                      background: `linear-gradient(135deg, ${t.primary}, ${t.bg})`,
                      borderColor: theme.name === t.name ? '#FFF' : 'transparent'
                    }}
                  >
                    {theme.name === t.name && <div className="w-2 h-2 rounded-full bg-white shadow-lg" />}
                  </div>
                  <span className="text-[10px] uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 bg-black/80 text-white px-2 py-1 rounded whitespace-nowrap">
                    {t.name}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1, rotate: 15 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full shadow-2xl flex items-center justify-center text-2xl transition-all duration-300"
        style={{ backgroundColor: theme.primary, color: theme.buttonText }}
      >
        <Palette size={28} />
      </motion.button>
    </div>
  );
};

// --- MAIN APP ---

export default function App() {
  const [searchFilter, setSearchFilter] = useState('All');
  const [advancedFilters, setAdvancedFilters] = useState<any>(null);

  const handleSearch = (type: string, filters?: any) => {
    setSearchFilter(type);
    setAdvancedFilters(filters);
    console.log('Advanced Filters Applied:', filters);
    const propertiesSection = document.getElementById('properties');
    if (propertiesSection) {
      propertiesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen transition-colors duration-500 overflow-x-hidden">
        <Navbar />
        
        <main>
          <HeroSection onSearch={handleSearch} />
          <CategoriesSection />
          <LatestProperties filterType={searchFilter} advancedFilters={advancedFilters} />
          <StatsBanner />
          <FeaturedProperties filterType={searchFilter} advancedFilters={advancedFilters} />
          <BestCollections />
          <TestimonialsSection />
          <TopListingPlaces />
          <AppDownload />
          <RecentPosts />
        </main>

        <Footer />
        <ThemeChanger />
      </div>
    </ThemeProvider>
  );
}
