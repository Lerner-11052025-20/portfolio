import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { FaDownload, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { useToast } from '../../context/ToastContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const { showToast } = useToast();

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

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY;
            setScrolled(scrollPosition > 50);

            // Update active section based on scroll position
            const sections = navItems.map(item => item.href.substring(1));
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    if (scrollPosition >= offsetTop - 100 && scrollPosition < offsetTop + offsetHeight - 100) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Initial check
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (e, href) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            const offsetTop = element.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
        setIsOpen(false);
    };

    return (
        <>
            {/* Backdrop blur overlay for content behind navbar */}
            <div
                className={`fixed top-0 left-0 right-0 h-24 z-40 pointer-events-none transition-all duration-500 ${scrolled ? 'backdrop-blur-sm bg-gradient-to-b from-black/30 to-transparent' : ''
                    }`}
            />

            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                        ? 'py-2'
                        : 'py-4'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div
                        className={`relative transition-all duration-500 ${scrolled
                                ? 'bg-gray-900/40 backdrop-blur-2xl shadow-2xl shadow-emerald-500/10 border border-emerald-500/20'
                                : 'bg-gray-900/20 backdrop-blur-md border border-gray-800/50'
                            } rounded-2xl overflow-hidden`}
                    >
                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-transparent to-emerald-500/5 opacity-0 hover:opacity-100 transition-opacity duration-500" />

                        {/* Animated border gradient */}
                        <div className={`absolute inset-0 rounded-2xl transition-opacity duration-500 ${scrolled ? 'opacity-100' : 'opacity-0'
                            }`}>
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/20 via-cyan-500/20 to-emerald-500/20 blur-xl" />
                        </div>

                        <div className="relative flex items-center justify-between px-6 py-4">
                            {/* Logo with enhanced animation */}
                            <motion.a
                                href="#home"
                                onClick={(e) => scrollToSection(e, '#home')}
                                className="flex items-center space-x-3 group relative z-10"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <div className="relative">
                                    <motion.div
                                        className="absolute inset-0 bg-emerald-500/20 rounded-lg blur-xl"
                                        animate={{
                                            scale: [1, 1.2, 1],
                                            opacity: [0.5, 0.8, 0.5]
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            ease: "easeInOut"
                                        }}
                                    />
                                    <span className="relative text-emerald-400 text-2xl md:text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                                        &lt;/&gt;
                                    </span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                                        Deep
                                    </span>
                                    <span className="text-[10px] text-gray-500 font-medium tracking-wider">
                                        DEVELOPER
                                    </span>
                                </div>
                            </motion.a>

                            {/* Desktop Navigation */}
                            <div className="hidden lg:flex items-center space-x-2">
                                {navItems.map((item, index) => {
                                    const isActive = activeSection === item.href.substring(1);
                                    return (
                                        <motion.a
                                            key={item.name}
                                            href={item.href}
                                            onClick={(e) => scrollToSection(e, item.href)}
                                            className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group ${isActive
                                                    ? 'text-emerald-400'
                                                    : 'text-gray-300 hover:text-emerald-400'
                                                }`}
                                            initial={{ opacity: 0, y: -20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.05, duration: 0.3 }}
                                            whileHover={{ y: -2 }}
                                        >
                                            {/* Active indicator */}
                                            {isActive && (
                                                <motion.div
                                                    layoutId="activeSection"
                                                    className="absolute inset-0 bg-emerald-500/10 rounded-lg border border-emerald-500/30"
                                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                                />
                                            )}

                                            {/* Hover background */}
                                            <span className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/10 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />

                                            <span className="relative z-10">{item.name}</span>

                                            {/* Animated underline */}
                                            <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'
                                                }`} />
                                        </motion.a>
                                    );
                                })}
                            </div>

                            {/* CTA Buttons */}
                            <div className="hidden lg:flex items-center space-x-3">
                                <motion.button
                                    onClick={handleDownloadResume}
                                    className="relative px-5 py-2.5 border-2 border-emerald-500/50 text-emerald-400 font-semibold rounded-xl hover:border-emerald-400 transition-all duration-300 flex items-center gap-2 overflow-hidden group"
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <span className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/20 to-emerald-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                                    <FaDownload size={14} className="relative z-10" />
                                    <span className="relative z-10">Resume</span>
                                </motion.button>

                                <motion.button
                                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                                    className="relative px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold rounded-xl transition-all duration-300 shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 overflow-hidden group"
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    <span className="relative z-10 flex items-center gap-2">
                                        Hire Me
                                        <motion.span
                                            animate={{ x: [0, 4, 0] }}
                                            transition={{ duration: 1.5, repeat: Infinity }}
                                        >
                                            →
                                        </motion.span>
                                    </span>
                                </motion.button>
                            </div>

                            {/* Mobile Menu Button */}
                            <motion.button
                                onClick={() => setIsOpen(!isOpen)}
                                className="lg:hidden relative z-10 text-white p-2.5 hover:bg-emerald-500/10 rounded-xl transition-all duration-300 border border-transparent hover:border-emerald-500/30"
                                whileTap={{ scale: 0.9 }}
                                whileHover={{ scale: 1.05 }}
                            >
                                <AnimatePresence mode="wait">
                                    {isOpen ? (
                                        <motion.div
                                            key="close"
                                            initial={{ rotate: -90, opacity: 0 }}
                                            animate={{ rotate: 0, opacity: 1 }}
                                            exit={{ rotate: 90, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <HiX size={28} />
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="menu"
                                            initial={{ rotate: 90, opacity: 0 }}
                                            animate={{ rotate: 0, opacity: 1 }}
                                            exit={{ rotate: -90, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <HiMenuAlt3 size={28} />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="lg:hidden mt-4 mx-4"
                        >
                            <div className="bg-gray-900/95 backdrop-blur-2xl border border-emerald-500/20 rounded-2xl shadow-2xl shadow-emerald-500/10 overflow-hidden">
                                {/* Gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-cyan-500/10 pointer-events-none" />

                                <div className="relative px-4 py-6 space-y-2">
                                    {navItems.map((item, index) => {
                                        const isActive = activeSection === item.href.substring(1);
                                        return (
                                            <motion.a
                                                key={item.name}
                                                href={item.href}
                                                onClick={(e) => scrollToSection(e, item.href)}
                                                className={`block px-5 py-3.5 rounded-xl transition-all duration-300 font-medium ${isActive
                                                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                                        : 'text-gray-300 hover:text-emerald-400 hover:bg-emerald-500/10 border border-transparent hover:border-emerald-500/20'
                                                    }`}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: index * 0.05 }}
                                                whileTap={{ scale: 0.98 }}
                                            >
                                                <div className="flex items-center justify-between">
                                                    <span>{item.name}</span>
                                                    {isActive && (
                                                        <motion.span
                                                            initial={{ scale: 0 }}
                                                            animate={{ scale: 1 }}
                                                            className="w-2 h-2 bg-emerald-400 rounded-full"
                                                        />
                                                    )}
                                                </div>
                                            </motion.a>
                                        );
                                    })}

                                    <div className="pt-4 space-y-3 border-t border-gray-800/50">
                                        <motion.button
                                            onClick={handleDownloadResume}
                                            className="w-full flex items-center justify-center gap-2 px-5 py-3.5 border-2 border-emerald-500/50 text-emerald-400 font-semibold rounded-xl hover:bg-emerald-500/10 hover:border-emerald-400 transition-all duration-300"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: navItems.length * 0.05 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            <FaDownload size={16} />
                                            <span>Download Resume</span>
                                        </motion.button>

                                        <motion.button
                                            onClick={(e) => {
                                                scrollToSection(e, '#contact');
                                            }}
                                            className="w-full px-5 py-3.5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold rounded-xl transition-all duration-300 shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: (navItems.length + 1) * 0.05 }}
                                            whileTap={{ scale: 0.98 }}
                                        >
                                            Hire Me →
                                        </motion.button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.nav>
        </>
    );
};

export default Navbar;
