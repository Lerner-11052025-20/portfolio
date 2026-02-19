import { useState, useEffect } from 'react';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { FaDownload, FaBriefcase, FaRegFileAlt } from 'react-icons/fa';
import { useToast } from '../../context/ToastContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const { showToast } = useToast();

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY;
            setScrolled(scrollPosition > 50);

            const sections = ['home', 'about', 'skills', 'projects', 'services', 'contact'];
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    if (scrollPosition >= offsetTop - 150 && scrollPosition < offsetTop + offsetHeight - 150) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (e, href) => {
        e.preventDefault();
        const targetId = href.replace('#', '');
        const element = document.getElementById(targetId);
        if (element) {
            const offsetTop = element.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
        setIsOpen(false);
    };

    const handleDownloadResume = (e) => {
        e.preventDefault();
        try {
            const link = document.createElement('a');
            link.href = '/resume.jpg';
            link.download = 'Deep_Sorathiya_Resume.jpg';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            showToast('Resume downloaded successfully!', 'success');
        } catch (error) {
            showToast('Failed to download resume. Please try again.', 'error');
        }
    };

    const navItems = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Services', href: '#services' },
        { name: 'Contact', href: '#contact' }
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none transition-all duration-500 pt-6 md:pt-8">
            <motion.nav
                initial={false}
                animate={{
                    width: scrolled ? 'auto' : '90%',
                    paddingLeft: scrolled ? '1.5rem' : '3.5rem',
                    paddingRight: scrolled ? '1.5rem' : '3rem',
                    backgroundColor: scrolled ? 'rgba(17, 24, 39, 0.8)' : 'rgba(17, 24, 39, 0.3)',
                    borderRadius: '9999px',
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 25 }}
                className="pointer-events-auto flex items-center justify-between backdrop-blur-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] py-4 group"
            >
                <div className="flex items-center gap-12 lg:gap-16">
                    {/* Brand Logo - Emerald Dot */}
                    <motion.a
                        href="#home"
                        onClick={(e) => scrollToSection(e, '#home')}
                        className="text-white font-black text-2xl tracking-tighter flex items-center gap-0.5"
                        whileHover={{ scale: 1.05 }}
                    >
                        Deep<span className="text-emerald-500">.</span>
                    </motion.a>

                    {/* Navigation - Desktop - Smooth Transitions */}
                    <div className="hidden md:flex items-center gap-2">
                        {navItems.map((item) => (
                            <motion.a
                                key={item.name}
                                href={item.href}
                                onClick={(e) => scrollToSection(e, item.href)}
                                className={`
                                    px-5 py-2.5 rounded-full text-[13px] font-bold tracking-[0.05em] transition-colors relative
                                    ${activeSection === item.href.substring(1)
                                        ? 'text-white'
                                        : 'text-gray-400 hover:text-white'
                                    }
                                `}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <span className="relative z-10">{item.name}</span>
                                {activeSection === item.href.substring(1) && (
                                    <motion.div
                                        layoutId="nav-pill"
                                        className="absolute inset-0 bg-emerald-500/10 border border-emerald-500/20 rounded-full"
                                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                    />
                                )}
                            </motion.a>
                        ))}
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    {/* Right Side Actions */}
                    <div className="hidden lg:flex items-center gap-8">
                        {/* Separator */}
                        <div className="h-6 w-[1px] bg-white/10" />

                        {/* Resume Link */}
                        <motion.button
                            onClick={handleDownloadResume}
                            className="flex items-center gap-3 text-gray-300 hover:text-emerald-400 text-[13px] font-semibold transition-colors"
                            whileHover={{ x: 2 }}
                        >
                            <div className="p-2 rounded-xl bg-white/5 border border-white/5 group-hover:border-emerald-500/30 transition-colors">
                                <FaRegFileAlt className="text-emerald-500" size={16} />
                            </div>
                            <span>Resume</span>
                        </motion.button>

                        {/* Hire Me Button - Emerald/Teal Gradient */}
                        <motion.button
                            whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(16, 185, 129, 0.3)' }}
                            whileTap={{ scale: 0.98 }}
                            className="flex items-center gap-3 px-8 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-500 text-white rounded-full text-[13px] font-black uppercase tracking-widest shadow-lg shadow-emerald-500/20"
                        >
                            <span>Hire Me</span>
                            <FaBriefcase size={14} className="opacity-90" />
                        </motion.button>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden text-white p-2.5 hover:bg-white/5 rounded-full transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <HiX size={26} /> : <HiMenuAlt3 size={26} />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu Backdrop */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-24 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-gray-900/90 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-6 shadow-2xl md:hidden pointer-events-auto"
                    >
                        <div className="flex flex-col gap-2">
                            {navItems.map((item) => (
                                <button
                                    key={item.name}
                                    onClick={(e) => scrollToSection(e, item.href)}
                                    className={`
                                        w-full text-left px-5 py-4 rounded-2xl text-base font-medium transition-all
                                        ${activeSection === item.href.substring(1)
                                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/20'
                                            : 'text-gray-300 hover:bg-white/5'
                                        }
                                    `}
                                >
                                    {item.name}
                                </button>
                            ))}
                            <div className="h-px bg-white/5 my-3" />
                            <button
                                onClick={handleDownloadResume}
                                className="w-full flex items-center justify-between px-5 py-4 rounded-2xl bg-white/5 text-white font-medium hover:bg-white/10 transition-colors"
                            >
                                <span>Download Resume</span>
                                <FaDownload size={16} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
