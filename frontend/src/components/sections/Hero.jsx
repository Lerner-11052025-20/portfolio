import { FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaArrowRight } from 'react-icons/fa';
import { useToast } from '../../context/ToastContext';
import { SiReact, SiNodedotjs, SiMongodb, SiTailwindcss, SiJavascript } from 'react-icons/si';
import profileImg from '../../assets/images/profile.jpg';

const Hero = () => {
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

    const stats = [
        { label: 'Experience', value: '3+', icon: '🚀' },
        { label: 'Projects', value: '50+', icon: '💼' },
        { label: 'Skills', value: '15+', icon: '⚡' },
        { label: 'Happy', value: '98%', icon: '⭐' }
    ];

    const techStack = [
        { icon: SiReact, name: 'React', color: '#61DAFB' },
        { icon: SiNodedotjs, name: 'Node.js', color: '#339933' },
        { icon: SiJavascript, name: 'JS', color: '#F7DF1E' },
        { icon: SiTailwindcss, name: 'Tailwind', color: '#06B6D4' },
    ];

    const socialLinks = [
        { icon: FaGithub, href: 'https://github.com/Lerner-11052025-20', label: 'GitHub' },
        { icon: FaLinkedin, href: 'https://linkedin.com/in/deepsorathiya7990', label: 'LinkedIn' },
        { icon: FaEnvelope, href: 'mailto:deep.professional803@gmail.com', label: 'Email' }
    ];

    return (
        <section id="home" className="h-screen relative overflow-hidden bg-black text-white flex items-center">
            {/* Static Background Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1.2px,transparent_1.2px),linear-gradient(90deg,rgba(16,185,129,0.03)_1.2px,transparent_1.2px)] bg-[size:90px_90px] opacity-25" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 pt-28 pb-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center h-full max-h-[85vh]">

                    {/* Left Content */}
                    <div className="space-y-6">
                        {/* Badge */}
                        <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-4 py-2">
                            <span className="text-emerald-400 text-sm">★</span>
                            <span className="text-gray-300 text-xs font-semibold uppercase tracking-widest">
                                React Developer | Ahmedabad, India
                            </span>
                        </div>

                        {/* Heading - Refined to Medium Size */}
                        <div className="space-y-2">
                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight italic">
                                <span className="block text-white">React.js</span>
                                <span className="block text-emerald-400">Developer</span>
                                <span className="block text-white text-4xl lg:text-5xl opacity-90 mt-1">Portfolio</span>
                            </h1>
                        </div>

                        {/* Description - Medium text */}
                        <p className="text-gray-400 text-lg leading-relaxed max-w-xl font-light">
                            Building modern, scalable web applications with React. Transforming complex ideas into exceptional digital experiences.
                        </p>

                        {/* CTA Buttons - Capsule Style */}
                        <div className="flex flex-wrap gap-5 pt-2">
                            <a
                                href="#contact"
                                className="px-8 py-3.5 bg-emerald-500 text-white font-bold rounded-full shadow-lg hover:bg-emerald-600 flex items-center gap-2 text-base"
                            >
                                Get in Touch <FaArrowRight size={14} />
                            </a>

                            <button
                                onClick={handleDownloadResume}
                                className="px-8 py-3.5 border border-emerald-500/50 text-emerald-400 font-bold rounded-full hover:bg-emerald-500/10 flex items-center gap-2 text-base"
                            >
                                <FaDownload size={16} /> Resume
                            </button>
                        </div>

                        {/* Tech Stack - Capsule Display */}
                        <div className="inline-flex items-center gap-6 bg-gray-900/40 border border-white/10 rounded-full px-6 py-4 mt-6">
                            <span className="text-xs text-emerald-500 uppercase tracking-[0.3em] font-black border-r border-white/10 pr-6">
                                Stacks
                            </span>
                            <div className="flex items-center gap-6 pl-2">
                                {techStack.map((tech, index) => (
                                    <div key={index} className="text-gray-400 hover:text-emerald-400" title={tech.name}>
                                        <tech.icon size={28} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Content - Profile & Stats Refined */}
                    <div className="relative flex items-center justify-center lg:justify-end gap-6">

                        {/* Stats - Refined card sizes */}
                        <div className="hidden md:flex flex-col gap-3">
                            {stats.map((stat, index) => (
                                <div
                                    key={index}
                                    className="bg-gray-900/40 border border-white/10 rounded-xl p-3 w-32 flex flex-col items-center justify-center text-center backdrop-blur-sm"
                                >
                                    <span className="text-xl mb-1">{stat.icon}</span>
                                    <span className="text-2xl font-black text-emerald-400 leading-none">{stat.value}</span>
                                    <span className="text-[9px] text-gray-500 uppercase font-black tracking-widest mt-1">{stat.label}</span>
                                </div>
                            ))}
                        </div>

                        {/* Image Section - Scaled to Medium */}
                        <div className="relative w-full max-w-[350px]">
                            <div className="relative bg-gray-900 rounded-[32px] overflow-hidden border border-white/10 shadow-[0_0_40px_rgba(16,185,129,0.08)] aspect-[4/5]">
                                {/* Image */}
                                <img
                                    src={profileImg}
                                    alt="Deep Sorathiya"
                                    className="w-full h-full object-cover grayscale-[10%]"
                                    onError={(e) => {
                                        e.target.src = 'https://via.placeholder.com/400x500/1f2937/10b981?text=Deep';
                                    }}
                                />

                                {/* Static badge on image */}
                                <div className="absolute top-4 right-4 bg-emerald-500 text-white px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest shadow-xl z-20">
                                    Online
                                </div>
                            </div>

                            {/* Social Links - Refined */}
                            <div className="absolute -right-4 top-1/2 -translate-y-1/2 flex flex-col gap-3 bg-gray-900/90 border border-white/10 rounded-xl p-2 z-20 backdrop-blur-md shadow-xl">
                                {socialLinks.map((social, index) => (
                                    <a
                                        key={index}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-gray-400 hover:text-emerald-400 p-1"
                                        title={social.label}
                                    >
                                        <social.icon size={20} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
