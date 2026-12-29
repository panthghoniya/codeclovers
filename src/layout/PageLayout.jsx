import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';

export default function PageLayout({ children }) {
    const pathname = usePathname();

    useEffect(() => {
        window.__lenis?.scrollTo(0, { immediate: true });
    }, [pathname]);

    return (
        <div key={pathname} className="relative">
            {/* The Curtain Overlay */}
            <motion.div
                className="fixed inset-0 bg-[#080808] z-[9999] origin-top pointer-events-none"
                initial={{ scaleY: 1 }}
                animate={{ scaleY: 0 }}
                transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            />
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                className="min-h-screen"
            >
                {children}
            </motion.div>
        </div>
    );
}
