import { FaLaptopCode, FaMobileAlt, FaPalette, FaCode, FaRocket, FaHandshake } from 'react-icons/fa';

const Services = () => {

    const services = [
        {
            id: 1,
            title: 'Frontend Development',
            description: 'Building responsive and performant web applications using React, Next.js, and modern JavaScript frameworks with pixel-perfect designs.',
            icon: FaLaptopCode,
            className: 'md:col-span-2',
            color: 'emerald',
            gradient: 'from-emerald-500 to-cyan-500'
        },
        {
            id: 2,
            title: 'Responsive Design',
            description: 'Creating mobile-first, responsive interfaces that work seamlessly across all devices and screen sizes with exceptional user experience.',
            icon: FaMobileAlt,
            className: 'md:col-span-2',
            color: 'blue',
            gradient: 'from-blue-500 to-cyan-500'
        },
        {
            id: 3,
            title: 'UI/UX Design',
            description: 'Designing intuitive and visually appealing user interfaces with a focus on usability.',
            icon: FaPalette,
            className: 'md:col-span-1',
            color: 'purple',
            gradient: 'from-purple-500 to-pink-500'
        },
        {
            id: 4,
            title: 'Custom Components',
            description: 'Developing reusable, scalable component libraries and design systems.',
            icon: FaCode,
            className: 'md:col-span-1',
            color: 'yellow',
            gradient: 'from-yellow-500 to-orange-500'
        },
        {
            id: 5,
            title: 'Performance Optimization',
            description: 'Optimizing web applications for speed and efficiency through code splitting and best practices.',
            icon: FaRocket,
            className: 'md:col-span-1',
            color: 'red',
            gradient: 'from-red-500 to-orange-500'
        },
        {
            id: 6,
            title: 'Code Review & Consulting',
            description: 'Providing expert code reviews, architecture consulting, and technical guidance.',
            icon: FaHandshake,
            className: 'md:col-span-1',
            color: 'green',
            gradient: 'from-green-500 to-emerald-500'
        }
    ];

    return (
        <section id="services" className="min-h-screen bg-black py-32 text-white relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
                <div className="absolute top-1/4 left-0 w-1 h-40 bg-emerald-500/20" />
                <div className="absolute bottom-1/4 right-0 w-1 h-40 bg-cyan-500/20" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-6 py-3 border border-emerald-500/30 rounded-full bg-emerald-500/10 text-emerald-400 text-sm font-semibold mb-6">
                        <FaCode size={14} />
                        WHAT I OFFER
                    </div>

                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 italic">
                        <span className="text-white">Built for innovation.</span>
                        <br />
                        <span className="text-gray-400">Designed for results.</span>
                    </h2>

                    <div className="max-w-2xl mx-auto">
                        <p className="text-gray-400 text-lg leading-relaxed">
                            Comprehensive solutions to transform your ideas into exceptional digital experiences.
                        </p>
                    </div>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service) => (
                        <div key={service.id} className={`relative ${service.className}`}>
                            {/* Card container */}
                            <div className="relative bg-gray-900 border border-gray-800 rounded-3xl p-8 h-full">
                                {/* Corner accents */}
                                <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-emerald-500/20 rounded-tr-3xl" />
                                <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-emerald-500/20 rounded-bl-3xl" />

                                {/* Icon container */}
                                <div className="relative mb-6">
                                    <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center border border-white/20 shadow-lg`}>
                                        <service.icon className="text-white text-2xl" />
                                    </div>
                                </div>

                                {/* Title */}
                                <h3 className="relative text-2xl font-bold mb-4 text-white">
                                    {service.title}
                                </h3>

                                {/* Description */}
                                <p className="relative text-gray-400 leading-relaxed text-sm">
                                    {service.description}
                                </p>

                                {/* Decorative element */}
                                <div className="absolute bottom-8 right-8 w-2 h-2 rounded-full bg-emerald-500/50" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;

