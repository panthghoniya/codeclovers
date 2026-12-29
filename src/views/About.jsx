'use client';

import React, { useRef, useEffect } from 'react';
import SectionTitle from '../components/ui/SectionTitle';
import ParallaxImage from '../components/ui/ParallaxImage';
import gsap from 'gsap';
import AboutMeSection from '../sections/AboutMeSection';
import ProcessSection from '../sections/ProcessSection';
import MotionTrail from '../components/ui/MotionTrail';
import TeamSection from '../sections/TeamSection';

export default function About() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {

            // Animate big numbers
            gsap.from('.stat-number', {
                textContent: 0,
                duration: 2,
                ease: 'power1.out',
                snap: { textContent: 1 },
                stagger: 0.2,
                scrollTrigger: {
                    trigger: '.stats-section',
                    start: 'top 80%',
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="w-full bg-background relative">
            <MotionTrail images={[
                '/trail-images/1.webp', '/trail-images/2.webp', '/trail-images/3.webp',
                '/trail-images/4.webp', '/trail-images/5.webp', '/trail-images/6.webp',
                '/trail-images/7.webp', '/trail-images/8.webp', '/trail-images/9.webp',
                '/trail-images/10.webp', '/trail-images/11.webp', '/trail-images/12.webp'
            ]} threshold={60} />

            <AboutMeSection />

            {/* Sticky Scroll Story Section */}
            {/* <section className="py-32 relative border-t border-white/10">
                <div className="container mx-auto px-6 md:px-12">
                    <div className="flex flex-col lg:flex-row gap-20"> */}

                        {/* Sticky Left Column */}
                        {/* <div className="lg:w-1/3">
                            <div className="sticky top-40">
                                <h2 className="text-5xl font-bold mb-6">Our Philosophy</h2>
                                <p className="text-white/50 text-lg uppercase tracking-widest">Est. 2026</p>
                            </div>
                        </div> */}

                        {/* Scrolling Right Column */}
                        {/* <div className="lg:w-2/3 space-y-32">
                            <div className="space-y-8 text-2xl font-light leading-relaxed text-white/80">
                                <p>Most agencies build websites. We build <span className="text-white font-medium">digital ecosystems</span> that breathe, react, and leave lasting impressions on users.</p>
                                <p>Based in New York, Palak Studio was founded when a motion designer and a systems engineer realized that the current web was too rigid.</p>
                            </div> */}

                            {/* Parallax Image Break */}
                            {/* <div className="h-[60vh] w-full">
                                <ParallaxImage
                                    src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2000&auto=format&fit=crop"
                                    alt="Agency Office"
                                    speed={0.3}
                                />
                            </div>

                            <div className="space-y-8 text-2xl font-light leading-relaxed text-white/80">
                                <p>We don't use templates. We don't cut corners. Every line of code and every Bezier curve is mathematically calculated to ensure <span className="italic text-accent">perfection</span>.</p>
                            </div>
                        </div>

                    </div>
                </div> */}
            {/* </section> */}

            {/* Process Section */}
            <ProcessSection />

       

            {/* Team Grid - 2 Members */}
            <TeamSection />

        </div>
    );
}
