'use client';

import Navbar from '../navigation/Navbar';
import Footer from './Footer';
import PageLayout from './PageLayout';
import CustomCursor from '../components/ui/CustomCursor';
import { useLenisScroll } from '../hooks/useLenisScroll';

/** Menu, footer, cursor and smooth scrolling shared by every page except the home page. */
export default function SiteShell({ children }) {
    useLenisScroll();

    return (
        <div className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-background font-sans">
            <CustomCursor />
            <Navbar />
            <main>
                <PageLayout>{children}</PageLayout>
            </main>
            <Footer />
        </div>
    );
}
