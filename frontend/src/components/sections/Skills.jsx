import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaFigma } from 'react-icons/fa';
import { SiJavascript, SiTypescript, SiTailwindcss, SiMongodb, SiExpress, SiNextdotjs, SiPostman, SiVite } from 'react-icons/si';

const Skills = () => {

    const skillCategories = [
        {
            id: 'frontend',
            title: 'Frontend Development',
            skills: [
                { name: 'React.js', level: 'Expert', years: '3+ years', value: 95, icon: FaReact },
                { name: 'JavaScript', level: 'Expert', years: '4+ years', value: 90, icon: SiJavascript },
                { name: 'TypeScript', level: 'Advanced', years: '2+ years', value: 85, icon: SiTypescript },
                { name: 'Next.js', level: 'Advanced', years: '2+ years', value: 85, icon: SiNextdotjs },
                { name: 'Tailwind CSS', level: 'Expert', years: '3+ years', value: 95, icon: SiTailwindcss },
            ]
        },
        {
            id: 'backend',
            title: 'Backend & APIs',
            skills: [
                { name: 'Node.js', level: 'Intermediate', years: '2+ years', value: 80, icon: FaNodeJs },
                { name: 'Express.js', level: 'Advanced', years: '2+ years', value: 85, icon: SiExpress },
                { name: 'MongoDB', level: 'Advanced', years: '2+ years', value: 85, icon: SiMongodb },
                { name: 'REST APIs', level: 'Advanced', years: '3+ years', value: 90, icon: FaNodeJs },
            ]
        },
        {
            id: 'tools',
            title: 'Tools & Others',
            skills: [
                { name: 'Git & GitHub', level: 'Advanced', years: '4+ years', value: 90, icon: FaGitAlt },
                { name: 'Responsive Design', level: 'Expert', years: '3+ years', value: 95, icon: FaHtml5 },
                { name: 'Figma', level: 'Intermediate', years: '2+ years', value: 75, icon: FaFigma },
                { name: 'Vite', level: 'Advanced', years: '1+ years', value: 85, icon: SiVite },
            ]
        }
    ];

    const getLevelColor = (level) => {
        switch (level) {
            case 'Expert': return 'text-emerald-400 border-emerald-500/40 bg-emerald-500/15';
            case 'Advanced': return 'text-blue-400 border-blue-500/40 bg-blue-500/15';
            case 'Intermediate': return 'text-yellow-400 border-yellow-500/40 bg-yellow-500/15';
            default: return 'text-gray-400 border-gray-500/40 bg-gray-500/15';
        }
    };

    const getProgressGradient = (level) => {
        switch (level) {
            case 'Expert': return 'from-emerald-500 via-emerald-400 to-cyan-400';
            case 'Advanced': return 'from-blue-500 via-blue-400 to-cyan-400';
            case 'Intermediate': return 'from-yellow-500 via-yellow-400 to-orange-400';
            default: return 'from-gray-500 via-gray-400 to-gray-300';
        }
    };

    return (
        <section id="skills" className="min-h-screen bg-black py-32 text-white relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
                <div className="absolute top-1/4 left-0 w-1 h-40 bg-emerald-500/20" />
                <div className="absolute bottom-1/4 right-0 w-1 h-40 bg-cyan-500/20" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-6 py-3 border border-emerald-500/30 rounded-full bg-emerald-500/5 text-emerald-400 text-sm font-semibold mb-6">
                        <span className="text-lg">✨</span>
                        My Expertise
                    </div>

                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 italic">
                        <span className="text-white">Skills &</span>{' '}
                        <span className="text-emerald-400">Technologies</span>
                    </h2>

                    <div className="max-w-2xl mx-auto">
                        <p className="text-gray-400 text-lg leading-relaxed">
                            A comprehensive overview of my technical skills and proficiency levels in building modern web applications.
                        </p>
                    </div>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skillCategories.map((category) => (
                        <div key={category.id} className="relative">
                            {/* Card container */}
                            <div className="relative bg-gray-900 border border-gray-800 rounded-3xl p-8 overflow-hidden">
                                <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500/30" />

                                <h3 className="relative text-2xl font-bold mb-8 text-white">
                                    {category.title}
                                </h3>

                                <div className="relative space-y-6">
                                    {category.skills.map((skill, skillIndex) => (
                                        <div key={skillIndex}>
                                            <div className="flex justify-between items-start mb-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="p-2.5 bg-gray-800 rounded-xl text-emerald-400 border border-gray-700">
                                                        <skill.icon size={20} />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-gray-200">{skill.name}</h4>
                                                        <span className="text-xs text-gray-500 font-medium">{skill.years}</span>
                                                    </div>
                                                </div>
                                                <span className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${getLevelColor(skill.level)}`}>
                                                    {skill.level}
                                                </span>
                                            </div>

                                            {/* Progress Bar */}
                                            <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden border border-gray-700">
                                                <div 
                                                    style={{ width: `${skill.value}%` }}
                                                    className={`h-full bg-gradient-to-r ${getProgressGradient(skill.level)} rounded-full`}
                                                />
                                            </div>

                                            <div className="text-xs text-emerald-400 font-semibold mt-1">
                                                {skill.value}%
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;

