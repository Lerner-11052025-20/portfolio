import { FaCode, FaLaptopCode, FaRocket, FaMobileAlt } from 'react-icons/fa';
import { SiReact } from 'react-icons/si';

const About = () => {

    const stats = [
        { value: '45+', label: 'Happy Clients', icon: '👥' },
        { value: '2.5K+', label: 'Code Commits', icon: '💻' },
        { value: '500+', label: 'GitHub Stars', icon: '⭐' }
    ];

    const expertiseCards = [
        {
            id: 'expertise',
            icon: FaCode,
            title: 'Expertise',
            description: 'Specialized in building scalable web applications with modern technologies and best practices.',
            colSpan: 'md:col-span-2'
        },
        {
            id: 'clean-code',
            icon: SiReact,
            title: 'Clean Code',
            description: 'Writing maintainable, documented code that scales.'
        },
        {
            id: 'performance',
            icon: FaRocket,
            title: 'Performance',
            description: 'Optimizing for speed and efficiency in every project.'
        }
    ];

    const bottomStats = [
        { value: '100%', label: 'Client Satisfaction' },
        { value: '24/7', label: 'Support Available' },
        { value: 'Fast', label: 'Delivery Time' }
    ];

    return (
        <section id="about" className="min-h-screen bg-black py-32 text-white relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse:80%_50%_at_50%_50%,black,transparent)]" />
                <div className="absolute top-1/3 left-0 w-1 h-32 bg-emerald-500/20" />
                <div className="absolute bottom-1/3 right-0 w-1 h-32 bg-cyan-500/20" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left Column - Text Content */}
                    <div className="space-y-8">
                        {/* Badge */}
                        <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-6 py-3">
                            <FaCode className="text-emerald-400 text-lg" />
                            <span className="text-emerald-400 font-semibold text-sm tracking-wide">Full-Stack Developer</span>
                        </div>

                        {/* Heading */}
                        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight italic">
                            <span className="block text-white">
                                Crafting Digital
                            </span>
                            <span className="block text-emerald-400">
                                Experiences That Matter
                            </span>
                        </h2>

                        {/* Description */}
                        <div className="relative">
                            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
                                <p>
                                    I'm a passionate React developer with a strong foundation in building scalable,
                                    performant web applications. I specialize in creating intuitive user interfaces
                                    that combine beautiful design with exceptional functionality.
                                </p>
                                <p>
                                    My expertise spans the entire frontend ecosystem, from React and Next.js to
                                    TypeScript and modern CSS frameworks. I'm committed to writing clean, maintainable
                                    code and staying current with the latest web technologies.
                                </p>
                                <p>
                                    When I'm not coding, you'll find me contributing to open-source projects,
                                    writing technical articles, or exploring new design trends.
                                </p>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8">
                            {stats.map((stat, index) => (
                                <div key={index} className="relative bg-gray-900 border border-gray-800 rounded-2xl p-5">
                                    <div className="text-2xl mb-2">{stat.icon}</div>
                                    <div className="text-3xl font-bold text-emerald-400 mb-1">
                                        {stat.value}
                                    </div>
                                    <div className="text-xs text-gray-400">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column - Bento Grid Features */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Expertise Cards */}
                        {expertiseCards.map((card) => (
                            <div key={card.id} className={`${card.colSpan || ''} relative`}>
                                <div className="relative bg-gray-900 p-8 rounded-3xl border border-gray-800 h-full overflow-hidden">
                                    {/* Corner accents */}
                                    <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-emerald-500/20 rounded-tr-3xl" />
                                    <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-cyan-500/20 rounded-bl-3xl" />

                                    {/* Icon container */}
                                    <div className="relative w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 border border-emerald-500/20">
                                        <card.icon className="text-emerald-400 text-2xl relative z-10" />
                                    </div>

                                    {/* Content */}
                                    <h3 className="relative text-2xl font-bold mb-3 text-white">
                                        {card.title}
                                    </h3>
                                    <p className="relative text-gray-400 leading-relaxed">
                                        {card.description}
                                    </p>
                                </div>
                            </div>
                        ))}

                        {/* Bottom Stats Card */}
                        <div className="md:col-span-2 relative">
                            <div className="relative bg-gray-900 p-8 rounded-3xl border border-gray-800">
                                <div className="relative flex flex-wrap justify-between items-center gap-8">
                                    {bottomStats.map((stat, index) => (
                                        <div key={index} className="flex-1 text-center min-w-[100px]">
                                            <div className="text-4xl font-bold text-emerald-400">
                                                {stat.value}
                                            </div>
                                            <div className="text-xs text-gray-400 mt-2 font-medium">{stat.label}</div>
                                        </div>
                                    ))}

                                    {/* Dividers */}
                                    <div className="hidden sm:block absolute top-1/2 left-1/3 -translate-y-1/2 w-px h-12 bg-gray-800" />
                                    <div className="hidden sm:block absolute top-1/2 right-1/3 -translate-y-1/2 w-px h-12 bg-gray-800" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;

