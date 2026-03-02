import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Close menu when route changes
    useEffect(() => {
        setIsMenuOpen(false);
    }, [location.pathname]);

    const getLinkClasses = (path) => {
        const isActive = location.pathname === path;
        return `text-sm font-bold transition-colors uppercase tracking-widest ${isActive
            ? 'text-primary border-b-2 border-primary'
            : 'text-white/70 hover:text-primary transition-colors'
            }`;
    };

    const getMobileLinkClasses = (path) => {
        const isActive = location.pathname === path;
        return `block text-xl font-bold py-4 uppercase tracking-widest transition-colors ${isActive
            ? 'text-primary'
            : 'text-white/80 hover:text-white'
            }`;
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50 glass-header border-b border-white/5 px-6 lg:px-20 py-4">
            <div className="flex items-center justify-between max-w-7xl mx-auto">
                <Link to="/" className="flex items-center gap-3 group relative z-[60]">
                    <span className="material-symbols-outlined text-primary text-3xl font-bold group-hover:scale-110 transition-transform">
                        local_fire_department
                    </span>
                    <h1 className="text-white text-xl font-extrabold tracking-tighter uppercase group-hover:text-white/90 transition-colors">
                        Sizzling Shack
                    </h1>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-10">
                    <Link to="/" className={getLinkClasses('/')}>Home</Link>
                    <Link to="/menu" className={getLinkClasses('/menu')}>Menu</Link>
                    <Link to="/reservations" className={getLinkClasses('/reservations')}>Reservations</Link>
                    <Link to="/about" className={getLinkClasses('/about')}>Our Story</Link>
                </nav>

                <div className="flex items-center gap-4 lg:gap-6 relative z-[60]">
                    <div className="hidden xl:flex items-center gap-2 text-primary">
                        <span className="material-symbols-outlined text-sm">timer</span>
                        <span className="text-[11px] font-black tracking-widest uppercase">24/7 All Night</span>
                    </div>
                    <Link
                        to="/reservations"
                        className="hidden sm:block bg-primary hover:bg-[#D43D0D] text-white px-6 lg:px-8 py-2.5 rounded-full text-sm font-black transition-all transform hover:scale-105 shadow-xl shadow-primary/25 uppercase tracking-tighter"
                    >
                        Book Now
                    </Link>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden flex items-center justify-center text-white"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle Navigation"
                    >
                        <span className="material-symbols-outlined text-3xl">
                            {isMenuOpen ? 'close' : 'menu'}
                        </span>
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Dropdown */}
            {isMenuOpen && (
                <div className="md:hidden fixed inset-0 z-50 bg-[#1A1A1A] pt-24 px-6 flex flex-col h-screen overflow-y-auto w-full">
                    <nav className="flex flex-col gap-2 mt-8">
                        <Link to="/" className={getMobileLinkClasses('/')}>Home</Link>
                        <Link to="/menu" className={getMobileLinkClasses('/menu')}>Menu</Link>
                        <Link to="/reservations" className={getMobileLinkClasses('/reservations')}>Reservations</Link>
                        <Link to="/about" className={getMobileLinkClasses('/about')}>Our Story</Link>
                    </nav>

                    <div className="mt-12 pt-8 border-t border-white/10 flex flex-col gap-6">
                        <Link
                            to="/reservations"
                            className="bg-primary text-center text-white px-8 py-4 rounded-full text-lg font-black uppercase tracking-widest"
                        >
                            Book A Table Now
                        </Link>

                        <div className="flex items-center justify-center gap-2 text-primary mt-4">
                            <span className="material-symbols-outlined">timer</span>
                            <span className="font-black tracking-widest uppercase">We Never Close - 24/7</span>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
