import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MonitorSmartphone, Code2, ShoppingCart, Rocket, Workflow, Lightbulb, Zap, Search, TrendingUp, Target } from 'lucide-react';

// Local Assets (Same as the homepage representation)
import webImg from '../../assets/web development.webp';
import shopifyImg from '../../assets/shopify development.webp';
import frontendImg from '../../assets/frontend.webp';
import seoImg from '../../assets/seo.webp';
import backendImg from '../../assets/backend.webp';

const services = [
    {
        id: 1,
        title: "Website Development",
        description: "We build fast, scalable, and fully custom websites that elevate your brand and provide seamless experiences across all devices.",
        icons: [
            <MonitorSmartphone key="1" className="w-8 h-8 text-white/40" />,
            <Code2 key="2" className="w-8 h-8 text-white" />
        ],
        image: webImg
    },
    {
        id: 2,
        title: "Shopify Development",
        description: "Creating powerful, high-converting Shopify stores with optimized product pages, smooth checkout flows, and custom theme designs.",
        icons: [
            <ShoppingCart key="1" className="w-8 h-8 text-white/40" />,
            <Rocket key="2" className="w-8 h-8 text-white" />
        ],
        image: shopifyImg
    },
    {
        id: 3,
        title: "Front-End Development",
        description: "Designing intuitive and visually stunning user interfaces that make your digital products easy to use and impossible to ignore.",
        icons: [
            <Workflow key="1" className="w-8 h-8 text-white/40" />,
            <Lightbulb key="2" className="w-8 h-8 text-white" />
        ],
        image: frontendImg
    },
    {
        id: 4,
        title: "Performance & SEO",
        description: "Improving website speed, technical architecture, and search engine visibility so your business ranks higher and reaches more customers.",
        icons: [
            <Zap key="1" className="w-8 h-8 text-white/40" />,
            <Search key="2" className="w-8 h-8 text-white" />
        ],
        image: seoImg
    },
    {
        id: 5,
        title: "Back-End Development",
        description: "Helping brands scale online with data-driven website structure, persuasive content flow, and user experiences focused on conversions.",
        icons: [
            <TrendingUp key="1" className="w-8 h-8 text-white/40" />,
            <Target key="2" className="w-8 h-8 text-white" />
        ],
        image: backendImg
    }
];

export default function ScrollServicesSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const sectionsRef = useRef([]);

    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-40% 0px -40% 0px', // Triggers more forgivingly over a 20vh center zone
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setActiveIndex(Number(entry.target.dataset.index));
                }
            });
        }, observerOptions);

        sectionsRef.current.forEach(section => {
            if (section) observer.observe(section);
        });

        return () => observer.disconnect();
    }, []);

    const activeService = services[activeIndex] || services[0];

    return (
        <section className="relative w-full bg-black text-white font-sans border-t border-white/10">
            {/* 
                We use flex-col on mobile (stacking naturally), 
                and flex-row on desktop (sticky left, scrolling right).
            */}
            <div className="flex flex-col md:flex-row relative">
                
                {/* --- Left Column: Sticky Content --- */}
                <div className="w-full md:w-[45%] lg:w-[40%] md:h-screen sticky top-0 flex flex-col justify-center px-8 md:px-16 lg:px-24 py-20 md:py-0 border-r border-white/5 z-10 bg-black">
                    
                    {/* Small Section Label */}
                    <div className="absolute top-12 left-8 md:left-16 lg:left-24 text-xs tracking-[0.2em] text-white/40 uppercase">
                        Capabilities
                    </div>

                    <div className="w-full max-w-sm relative min-h-[300px] flex flex-col justify-center">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeService.id}
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -40 }}
                                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                                className="flex flex-col relative"
                            >
                                {/* Icons Row */}
                                <div className="flex gap-4 mb-8">
                                    {activeService.icons.map((icon, i) => (
                                        <div key={i} className="w-14 h-14 rounded-full border border-white/10 bg-white/5 flex items-center justify-center backdrop-blur-md">
                                            {icon}
                                        </div>
                                    ))}
                                </div>

                                {/* Title */}
                                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-tight">
                                    {activeService.title}
                                </h2>

                                {/* Description */}
                                <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed">
                                    {activeService.description}
                                </p>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Progress Indicator (01 / 03) */}
                    <div className="absolute bottom-12 left-8 md:left-16 lg:left-24 flex items-center gap-4 text-sm font-mono text-white/40">
                        <span className="text-white">0{activeIndex + 1}</span>
                        <div className="w-12 h-[1px] bg-white/20">
                            <motion.div 
                                className="h-full bg-white"
                                initial={false}
                                animate={{ width: `${((activeIndex + 1) / services.length) * 100}%` }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                            />
                        </div>
                        <span>0{services.length}</span>
                    </div>

                </div>

                {/* --- Right Column: Scrolling Media --- */}
                <div className="w-full md:w-[55%] lg:w-[60%] flex flex-col relative">
                    {/* Background Noise/Grid for right side (optional premium feel) */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

                    {services.map((service, index) => (
                        <div 
                            key={service.id}
                            data-index={index}
                            ref={el => sectionsRef.current[index] = el}
                            className="w-full h-screen flex flex-col items-center justify-center p-6 md:p-12 lg:p-24 relative"
                        >
                            <div className="w-full h-full max-h-[800px] rounded-3xl overflow-hidden relative group">
                                {/* The Image */}
                                <img 
                                    src={service.image} 
                                    alt={service.title}
                                    className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)]"
                                />
                                {/* Overlay / Border Inner */}
                                <div className="absolute inset-0 border border-white/10 rounded-3xl pointer-events-none" />
                                
                                {/* Mobile-only overlay text (since left column is stacked on mobile) */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8 md:hidden">
                                    <h3 className="text-3xl font-bold mb-2">{service.title}</h3>
                                    <p className="text-white/70 text-sm leading-relaxed">{service.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
