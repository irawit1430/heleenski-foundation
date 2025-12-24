import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
};

interface NavLinkProps {
    targetId: string;
    children: React.ReactNode;
    onClick: (id: string) => void;
}

const NavLink: React.FC<NavLinkProps> = ({ targetId, children, onClick }) => (
    <button
        onClick={() => onClick(targetId)}
        className="group relative px-3 py-2 text-xs font-bold uppercase tracking-widest text-text-light dark:text-text-dark transition-colors hover:text-primary"
    >
        {children}
        {/* Micro-interaction: Animated expansion line */}
        <span className="absolute bottom-1 left-1/2 h-0.5 w-0 bg-primary transition-all duration-300 ease-out -translate-x-1/2 group-hover:w-1/2"></span>
    </button>
);

interface MobileNavLinkProps {
    targetId: string;
    children: React.ReactNode;
    onClose: () => void;
    onClick: (id: string) => void;
}

const MobileNavLink: React.FC<MobileNavLinkProps> = ({ targetId, children, onClose, onClick }) => (
    <button
        onClick={() => { onClick(targetId); onClose(); }}
        className="block w-full text-left py-2 px-4 text-text-light dark:text-text-dark hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors text-base font-bold"
    >
        {children}
    </button>
);

interface FooterLinkProps {
    targetId: string;
    children: React.ReactNode;
    onClick: (id: string) => void;
}

const FooterLink: React.FC<FooterLinkProps> = ({ targetId, children, onClick }) => (
    <li>
        <button
            onClick={() => onClick(targetId)}
            className="hover:text-white transition-colors cursor-pointer bg-transparent border-0 p-0 text-left text-gray-400 text-sm"
        >
            {children}
        </button>
    </li>
);

export const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavigation = (id: string) => {
        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(() => scrollToSection(id), 100);
        } else {
            scrollToSection(id);
        }
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50 flex justify-center py-3 px-4 transition-all duration-300 pointer-events-none">
            {/* Floating Island Container */}
            <div className={`
                pointer-events-auto
                relative flex items-center justify-between
                transition-all duration-500 cubic-bezier(0.4, 0, 0.2, 1)
                ${isScrolled ? 'w-[92%] max-w-4xl py-2 px-5 shadow-xl bg-surface-light/90 dark:bg-surface-dark/80' : 'w-[96%] max-w-5xl py-3 px-6 shadow-lg bg-surface-light/80 dark:bg-surface-dark/70'}
                backdrop-blur-xl border border-white/40 dark:border-white/10
                rounded-full
            `}>
                {/* Logo Area */}
                <button onClick={() => handleNavigation('home')} className="flex items-center gap-2.5 group bg-transparent border-0 p-0 cursor-pointer focus:outline-none">
                    <img src="/assets/heleenski-logo.png" alt="Heleenski Foundation" className="h-12 md:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105" />
                </button>

                {/* Desktop Menu - Island Style */}
                <div className="hidden md:flex items-center space-x-1">
                    <NavLink targetId="home" onClick={handleNavigation}>Home</NavLink>
                    <NavLink targetId="about" onClick={handleNavigation}>Philosophy</NavLink>
                    <NavLink targetId="initiatives" onClick={handleNavigation}>Initiatives</NavLink>
                    <NavLink targetId="volunteer" onClick={handleNavigation}>Join Us</NavLink>
                </div>

                {/* CTA & Mobile Toggle */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => navigate('/donate')}
                        className="hidden md:block bg-primary hover:bg-[#b04d2e] text-white font-bold py-2.5 px-5 rounded-full transition-all shadow-md hover:shadow-primary/30 transform hover:-translate-y-0.5 active:translate-y-0 text-xs tracking-wide uppercase"
                    >
                        Donate
                    </button>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors focus:outline-none text-text-light dark:text-text-dark"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span className="material-icons text-2xl">
                            {isMenuOpen ? 'close' : 'menu'}
                        </span>
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown - Detached Floating Card */}
            <div
                className={`
                    pointer-events-auto
                    absolute top-full mt-2 w-[90%] max-w-sm
                    bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-2xl
                    rounded-2xl shadow-2xl border border-white/20
                    transition-all duration-300 ease-out origin-top
                    ${isMenuOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-4 pointer-events-none'}
                `}
            >
                <nav className="flex flex-col p-5 space-y-1">
                    <MobileNavLink targetId="home" onClose={() => setIsMenuOpen(false)} onClick={handleNavigation}>Home</MobileNavLink>
                    <MobileNavLink targetId="about" onClose={() => setIsMenuOpen(false)} onClick={handleNavigation}>Philosophy</MobileNavLink>
                    <MobileNavLink targetId="initiatives" onClose={() => setIsMenuOpen(false)} onClick={handleNavigation}>Initiatives</MobileNavLink>
                    <MobileNavLink targetId="volunteer" onClose={() => setIsMenuOpen(false)} onClick={handleNavigation}>Join Us</MobileNavLink>
                    <div className="pt-3">
                        <button
                            onClick={() => { navigate('/donate'); setIsMenuOpen(false); }}
                            className="block w-full text-center bg-primary hover:bg-[#b04d2e] text-white font-bold py-3 rounded-xl shadow-lg transition-all active:scale-95 text-sm"
                        >
                            Invest in a Student
                        </button>
                    </div>
                </nav>
            </div>
        </header>
    );
};

export const Footer: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleNavigation = (id: string) => {
        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(() => scrollToSection(id), 100);
        } else {
            scrollToSection(id);
        }
    };

    return (
        <footer id="footer" className="bg-gray-900 text-gray-300 text-sm">
            <div className="container mx-auto px-6 py-20">
                <div className="grid md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-xl font-bold font-display text-white mb-3 flex items-center gap-2">
                            <span className="material-icons text-primary text-lg">explore</span>
                            Heleenski
                        </h3>
                        <p className="text-gray-400 text-xs leading-relaxed mb-3">
                            Navigating the Future Through Education. We bridge the gap between talent and opportunity.
                        </p>
                        <div className="text-[10px] text-gray-500 space-y-0.5">
                            <p>Reg No: S/12345/2024</p>
                            <p>12A & 80G Certified Tax Exempt</p>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-semibold text-white mb-3 text-sm">Quick Links</h4>
                        <ul className="space-y-1.5">
                            <FooterLink targetId="about" onClick={handleNavigation}>Our Philosophy</FooterLink>
                            <FooterLink targetId="initiatives" onClick={handleNavigation}>Initiatives</FooterLink>
                            <FooterLink targetId="volunteer" onClick={handleNavigation}>Get Involved</FooterLink>
                            <FooterLink targetId="stories" onClick={handleNavigation}>Stories</FooterLink>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-white mb-3 text-sm">Support</h4>
                        <ul className="space-y-1.5">
                            <FooterLink targetId="footer" onClick={handleNavigation}>Contact Us</FooterLink>
                            <FooterLink targetId="footer" onClick={handleNavigation}>Privacy Policy</FooterLink>
                            <FooterLink targetId="footer" onClick={handleNavigation}>Terms of Service</FooterLink>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-white mb-3 text-sm">Contact</h4>
                        <div className="space-y-2">
                            <div className="flex items-start gap-2">
                                <span className="material-icons text-gray-500 text-xs mt-0.5">location_on</span>
                                <p className="text-gray-400 text-xs">Heleenski Foundation Head Office<br />Patna, Bihar, India</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="material-icons text-gray-500 text-xs">email</span>
                                <p className="text-gray-400 text-xs">contact@heleenski.org</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="material-icons text-gray-500 text-xs">phone</span>
                                <p className="text-gray-400 text-xs">+91 [Your Number]</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-8 border-t border-gray-800 pt-6 text-center text-gray-500 text-xs flex flex-col md:flex-row justify-between items-center">
                    <p>© 2025 Heleenski Foundation. All Rights Reserved.</p>
                    <div className="flex gap-4 mt-3 md:mt-0">
                        <span className="opacity-50 hover:opacity-100 transition-opacity cursor-pointer">Terms</span>
                        <span className="opacity-50 hover:opacity-100 transition-opacity cursor-pointer">Privacy</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};