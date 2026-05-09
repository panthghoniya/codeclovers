import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const topSkills = [
    "React.js", "Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Framer Motion", "Three.js", "Redux", "GraphQL"
];

const bottomSkills = [
    "Node.js", "Express.js", "MongoDB", "PostgreSQL", "REST APIs", "Git", "Webpack", "Vite", "Firebase"
];

const MarqueeRow = ({ skills, direction = 1 }) => {
    // Duplicate skills multiple times to ensure the loop is seamless even on large screens
    const duplicatedSkills = [...skills, ...skills, ...skills, ...skills];

    return (
        <div className="flex overflow-hidden relative w-full mb-4 md:mb-6 group">
            <motion.div
                className="flex gap-4 md:gap-8 whitespace-nowrap min-w-max pr-4 md:pr-8"
                animate={{ 
                    x: direction === 1 ? ["0%", "-25%"] : ["-25%", "0%"]
                }}
                transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: 35
                }}
            >
                {duplicatedSkills.map((skill, index) => (
                    <div 
                        key={index} 
                        className="px-6 py-3 md:px-8 md:py-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm flex items-center justify-center min-w-max hover:bg-white/10 hover:border-accent/50 transition-all duration-300 cursor-default"
                    >
                        <span className="text-xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500 uppercase tracking-wider group-hover:from-white group-hover:to-gray-300 transition-colors duration-300">
                            {skill}
                        </span>
                    </div>
                ))}
            </motion.div>
        </div>
    );
};

export default function SkillsSection() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Subtly move the marquees based on scroll position for an extra dynamic feel
    const yTransformTop = useTransform(scrollYProgress, [0, 1], [0, -50]);
    const yTransformBottom = useTransform(scrollYProgress, [0, 1], [0, 50]);

    return (
        <section ref={containerRef} className="py-32 bg-black relative border-t border-white/5 overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-6 md:px-12 relative z-10 mb-24 flex flex-col items-center text-center">
                <motion.span 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-accent uppercase tracking-[0.3em] text-sm font-bold mb-6 flex items-center justify-center gap-4"
                >
                    <span className="w-12 h-[1px] bg-accent/50 block"></span>
                    My Arsenal
                    <span className="w-12 h-[1px] bg-accent/50 block"></span>
                </motion.span>
                <motion.h2 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight"
                >
                    Core <br className="md:hidden"/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-accent italic pr-4">Expertise</span>
                </motion.h2>
            </div>

            {/* Marquee Containers */}
            <div className="relative w-full flex flex-col items-center justify-center -rotate-2 scale-105">
                <motion.div style={{ y: yTransformTop }} className="w-full">
                    <MarqueeRow skills={topSkills} direction={1} />
                </motion.div>
                <motion.div style={{ y: yTransformBottom }} className="w-full">
                    <MarqueeRow skills={bottomSkills} direction={-1} />
                </motion.div>
            </div>
            
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] z-20"></div>
        </section>
    );
}
