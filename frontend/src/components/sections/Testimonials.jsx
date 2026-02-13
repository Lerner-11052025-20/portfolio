import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const testimonials = [
        {
            id: 1,
            name: 'Sarah Mitchell',
            role: 'CTO',
            company: 'TechStart Inc.',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=687&q=80',
            quote: "Outstanding work on our React application. Alex delivered a high-performance, scalable solution that exceeded our expectations. The attention to detail and code quality was exceptional.",
            stat: '3x',
            statDesc: 'Faster Delivery',
            rating: 5,
            gradient: 'from-emerald-500 to-cyan-500'
        },
        {
            id: 2,
            name: 'David Anderson',
            role: 'Product Manager',
            company: 'Innovate Solutions',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=687&q=80',
            quote: "The responsive design implementation was flawless. Our mobile conversion rates increased significantly after the redesign. Highly recommended for any frontend development needs.",
            stat: '40%',
            statDesc: 'Conversion Rate',
            rating: 5,
            gradient: 'from-blue-500 to-purple-500'
        },
        {
            id: 3,
            name: 'Emily Chen',
            role: 'Founder',
            company: 'Creative Studio',
            image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=688&q=80',
            quote: "A true professional who understands both design and technology. The custom components built for our design system are robust, accessible, and easy to maintain.",
            stat: '100%',
            statDesc: 'Client Satisfaction',
            rating: 5,
            gradient: 'from-purple-500 to-pink-500'
        }
    ];

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    useEffect(() => {
        const timer = setInterval(nextSlide, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section id="testimonials" className="min-h-screen bg-black py-32 text-white relative overflow-hidden flex items-center">
            {/* Enhanced Background Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Animated gradient orbs */}
                <motion.div
                    className="absolute top-1/3 left-0 w-[700px] h-[700px] bg-emerald-500/10 rounded-full blur-[130px]"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.1, 0.2, 0.1]
                    }}
                    transition={{
                        duration: 9,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute bottom-1/3 right-0 w-[600px] h-[600px] bg-purple-500/8 rounded-full blur-[110px]"
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.08, 0.15, 0.08]
                    }}
                    transition={{
                        duration: 11,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />

                {/* Grid pattern overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    {/* Badge with glassmorphism */}
                    <motion.div
                        className="inline-flex items-center gap-2 px-6 py-3 border border-emerald-500/30 rounded-full bg-emerald-500/10 backdrop-blur-xl shadow-lg shadow-emerald-500/10 text-emerald-400 text-sm font-semibold mb-6"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <motion.span
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        >
                            <FaQuoteLeft size={14} />
                        </motion.span>
                        TESTIMONIALS
                    </motion.div>

                    {/* Heading with gradient */}
                    <motion.h2
                        className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        viewport={{ once: true }}
                    >
                        <span className="bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
                            Trusted by forward-
                        </span>
                        <br />
                        <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-500 bg-clip-text text-transparent">
                            thinking teams
                        </span>
                    </motion.h2>

                    {/* Description with blur background */}
                    <motion.div
                        className="relative max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        viewport={{ once: true }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-transparent rounded-2xl blur-xl" />
                        <p className="relative text-gray-400 text-lg leading-relaxed">
                            Empowering clients with design-driven, high-quality solutions built for success.
                        </p>
                    </motion.div>
                </motion.div>

                {/* Slider Content */}
                <div className="relative max-w-5xl mx-auto">
                    {/* Navigation Buttons */}
                    <motion.button
                        onClick={prevSlide}
                        whileHover={{ scale: 1.1, x: -5 }}
                        whileTap={{ scale: 0.9 }}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 z-20 p-4 rounded-full bg-gray-900/60 backdrop-blur-xl border border-emerald-500/20 hover:border-emerald-500/40 hover:bg-emerald-500/20 transition-all hidden md:block group shadow-lg"
                    >
                        <FaChevronLeft size={20} className="text-gray-400 group-hover:text-emerald-400 transition-colors" />
                    </motion.button>
                    <motion.button
                        onClick={nextSlide}
                        whileHover={{ scale: 1.1, x: 5 }}
                        whileTap={{ scale: 0.9 }}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 z-20 p-4 rounded-full bg-gray-900/60 backdrop-blur-xl border border-emerald-500/20 hover:border-emerald-500/40 hover:bg-emerald-500/20 transition-all hidden md:block group shadow-lg"
                    >
                        <FaChevronRight size={20} className="text-gray-400 group-hover:text-emerald-400 transition-colors" />
                    </motion.button>

                    <div className="overflow-hidden">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, x: 100 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -100 }}
                                transition={{ duration: 0.5 }}
                                className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
                            >
                                {/* Image Side */}
                                <motion.div
                                    className="relative group"
                                    whileHover={{ scale: 1.02 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {/* Glow effect */}
                                    <div className={`absolute inset-0 bg-gradient-to-r ${testimonials[currentIndex].gradient} rounded-3xl blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />

                                    <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-emerald-500/20 group-hover:border-emerald-500/40 transition-all">
                                        <img
                                            src={testimonials[currentIndex].image}
                                            alt={testimonials[currentIndex].name}
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

                                        {/* Gradient overlay on hover */}
                                        <div className={`absolute inset-0 bg-gradient-to-t ${testimonials[currentIndex].gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />

                                        {/* Floating Stat Card */}
                                        <div className="absolute bottom-6 left-6 right-6 p-5 bg-gray-900/70 backdrop-blur-2xl border border-emerald-500/30 rounded-2xl shadow-lg">
                                            <div className={`text-4xl font-bold bg-gradient-to-r ${testimonials[currentIndex].gradient} bg-clip-text text-transparent mb-1`}>
                                                {testimonials[currentIndex].stat}
                                            </div>
                                            <div className="text-sm text-gray-200 font-semibold">
                                                {testimonials[currentIndex].statDesc}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Content Side */}
                                <div className="space-y-6">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ delay: 0.3, type: "spring" }}
                                        className={`w-16 h-16 bg-gradient-to-br ${testimonials[currentIndex].gradient} rounded-2xl flex items-center justify-center shadow-lg`}
                                    >
                                        <FaQuoteLeft className="text-white text-2xl" />
                                    </motion.div>

                                    <blockquote className="text-xl md:text-2xl font-medium leading-relaxed text-gray-200">
                                        "{testimonials[currentIndex].quote}"
                                    </blockquote>

                                    <div className="flex items-center gap-1">
                                        {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ opacity: 0, scale: 0 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: 0.5 + (i * 0.1) }}
                                            >
                                                <FaStar className="text-emerald-500" size={18} />
                                            </motion.div>
                                        ))}
                                    </div>

                                    <div className="pt-6 border-t border-white/10">
                                        <div className="font-bold text-2xl bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                                            {testimonials[currentIndex].name}
                                        </div>
                                        <div className="text-emerald-400 text-sm mt-2 font-medium">
                                            {testimonials[currentIndex].role}, {testimonials[currentIndex].company}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Pagination Dots */}
                    <div className="flex justify-center gap-3 mt-12">
                        {testimonials.map((_, index) => (
                            <motion.button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                whileHover={{ scale: 1.2 }}
                                whileTap={{ scale: 0.9 }}
                                className={`h-2 rounded-full transition-all duration-300 ${index === currentIndex
                                        ? 'w-8 bg-gradient-to-r from-emerald-500 to-cyan-500'
                                        : 'w-2 bg-gray-600 hover:bg-gray-500'
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
