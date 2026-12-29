import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import SectionTitle from '../components/ui/SectionTitle';

// Local Assets
import palakImg from '../assets/Palak image.webp';
import panthImg from '../assets/Panth image.webp';

// Lucide Icons for Socials
import { Linkedin, Mail } from 'lucide-react';

const teamMembers = [
    {
        name: 'Code Clover',
        role: 'Developer',
        img: palakImg,
        bio: 'I craft digital experiences where design meets logic. From Shopify stores to modern web interfaces, I focus on making things simple, fast, and effective.',
        socials: { linkedin: 'https://www.linkedin.com/in/palak-dhalani-b58203345/', email: 'palakdhalani17@gmail.com' }
    },
    {
        name: 'Panth',
        role: 'Developer',
        img: panthImg,
        bio: 'I craft digital experiences where design meets logic. From Shopify stores to modern web interfaces, I focus on making things simple, fast, and effective.',
        socials: { linkedin: 'https://www.linkedin.com/in/panth-ghoniya-920757397/', email: 'ghoniyapanth5@gmail.com' }
    }
];

function TeamCard({ member }) {
    const ref = useRef(null);

    // 3D Tilt Effect Logic
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        
        const width = rect.width;
        const height = rect.height;
        
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = (mouseX / width) - 0.5;
        const yPct = (mouseY / height) - 0.5;

        // Rotation intensity
        x.set(xPct * 15);
        y.set(yPct * 15);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                transformStyle: "preserve-3d",
                rotateX: useMotionTemplate`${mouseYSpring}deg`,
                rotateY: useMotionTemplate`${mouseXSpring}deg`,
            }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="group relative flex flex-col items-center w-full max-w-sm mx-auto perspective-1000"
        >
            {/* Image Container */}
            <div 
                className="w-full aspect-[3/4] rounded-2xl overflow-hidden relative border border-white/5 bg-white/5 shadow-2xl transition-all duration-500 group-hover:border-accent/30"
                style={{ transform: "translateZ(30px)" }}
            >
                {/* Image */}
                <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-110 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                />

                {/* Glassmorphism Bio Overlay (Reveals on Hover) */}
                <div className="absolute inset-x-0 bottom-0 p-6 bg-black/60 backdrop-blur-md border-t border-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out">
                    <p className="text-white/80 text-sm font-light leading-relaxed mb-4">
                        {member.bio}
                    </p>
                    
                    {/* Socials */}
                    <div className="flex gap-4">
                        <a href={member.socials.linkedin} className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:bg-accent hover:border-accent hover:text-black transition-colors">
                            <Linkedin size={14} />
                        </a>
                        <a href={member.socials.email} className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:bg-accent hover:border-accent hover:text-black transition-colors">
                            <Mail size={14} />
                        </a>
                    </div>
                </div>

                {/* Subtle Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 pointer-events-none" />
            </div>

            {/* Floating Info */}
            <div 
                className="mt-8 text-center pointer-events-none transition-transform duration-500"
                style={{ transform: "translateZ(50px)" }}
            >
                <h4 className="text-4xl font-black mb-2 tracking-tight text-white group-hover:text-accent transition-colors duration-300">
                    {member.name}
                </h4>
                <p className="text-white/40 uppercase tracking-[0.2em] text-xs font-semibold">
                    {member.role}
                </p>
            </div>
            
            {/* Background Glow Effect */}
            <div className="absolute inset-0 -z-10 bg-accent/20 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
        </motion.div>
    );
}

export default function TeamSection() {
    return (
        <section className="bg-[#050505] py-32 md:py-48 relative overflow-hidden">
            <div className="container mx-auto px-6 md:px-12">
                <div className="mb-24 flex flex-col md:flex-row justify-between items-center md:items-end gap-8 text-center md:text-left">
                    <SectionTitle>The Core Team</SectionTitle>
                    <p className="max-w-md text-white/50 text-lg md:text-xl font-light leading-relaxed">
                        Behind every digital masterpiece is a duo obsessed with pushing boundaries, challenging the status quo, and perfecting the craft.
                    </p>
                </div>

                {/* Using a larger max-w and flex/grid layout to center 2 members elegantly */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 max-w-5xl mx-auto items-center justify-center">
                    {teamMembers.map((member, i) => (
                        <TeamCard key={i} member={member} />
                    ))}
                </div>
            </div>
        </section>
    );
}
