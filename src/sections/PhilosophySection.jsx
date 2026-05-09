import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SectionTitle from '../components/ui/SectionTitle';

const philosophies = [
    {
        id: '01',
        title: 'Design Excellence',
        desc: 'We obsess over every pixel, ensuring our digital experiences are not only functional but aesthetically breathtaking.',
        icon: '✨'
    },
    {
        id: '02',
        title: 'User-Centric Approach',
        desc: 'Everything we build starts with the user. Intuitive flows and seamless interactions sit at the heart of our engineering.',
        icon: '🎯'
    },
    {
        id: '03',
        title: 'Continuous Innovation',
        desc: 'We leverage cutting-edge technologies and modern frameworks to push the boundaries of what is possible on the web.',
        icon: '🚀'
    }
];

export default function PhilosophySection() {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    const yBackground = useTransform(scrollYProgress, [0, 1], [0, 100]);

    return (
        <section
            ref={sectionRef}
            className="relative py-32 md:py-48 bg-background overflow-hidden text-white"
        >
            {/* Dynamic Background Elements */}
            <motion.div
                style={{ y: yBackground }}
                className="absolute inset-0 pointer-events-none opacity-20"
            >
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[150px]" />
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[150px]" />
            </motion.div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <SectionTitle>Our Philosophy</SectionTitle>
                        </motion.div>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                        className="max-w-md"
                    >
                        <p className="text-white/50 text-lg md:text-xl font-light leading-relaxed">
                            We don't settle for ordinary. We craft premium digital products built on a foundation of quality, integrity, and relentless ambition.
                        </p>
                    </motion.div>
                </div>

                {/* Cards Container */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {philosophies.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
                            whileHover={{ y: -10 }}
                            className="group relative p-10 rounded-3xl bg-white/[0.03] border border-white/10 overflow-hidden hover:bg-white/[0.05] hover:border-accent/50 transition-all duration-500 backdrop-blur-sm"
                        >
                            {/* Hover Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                            
                            <div className="relative z-10 flex flex-col h-full">
                                <span className="text-4xl mb-8 opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-transform duration-500 origin-left">
                                    {item.icon}
                                </span>
                                <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4 text-white group-hover:text-accent transition-colors duration-300">
                                    {item.title}
                                </h3>
                                <p className="text-white/50 leading-relaxed font-light flex-grow">
                                    {item.desc}
                                </p>
                                
                                <div className="mt-8 flex justify-between items-center border-t border-white/10 pt-6">
                                    <span className="text-white/20 font-mono text-sm tracking-wider">
                                        PHILO {item.id}
                                    </span>
                                    <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-accent group-hover:bg-accent/10 transition-colors duration-300">
                                        <div className="w-1.5 h-1.5 rounded-full bg-white/50 group-hover:bg-accent transition-colors duration-300" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
