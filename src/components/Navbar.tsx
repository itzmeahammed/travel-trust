import { useEffect, useState } from 'react';
import { Plane, Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 100);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' },
        { name: 'Services', href: '/services' },
        { name: 'Blog', href: '/blog' },
    ];

    return (
        <>
            <motion.header
                initial={{ y: -100 }}
                animate={{
                    y: 0,
                    width: scrolled ? '90%' : '100%',
                    maxWidth: scrolled ? '800px' : '100%',
                    top: scrolled ? '20px' : '0px',
                    borderRadius: scrolled ? '50px' : '0px',
                }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                    'fixed left-0 right-0 z-50 mx-auto transition-all duration-500 ease-in-out px-6',
                    scrolled
                        ? 'bg-white/90 backdrop-blur-md shadow-2xl py-3 border border-white/20'
                        : 'bg-transparent py-6 md:px-12'
                )}
            >
                <div className="flex items-center justify-between w-full h-full">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group cursor-pointer relative z-50">
                        <div className={cn(
                            "relative flex items-center justify-center overflow-hidden bg-white/50 backdrop-blur-sm transition-all duration-500",
                            scrolled ? "w-10 h-10 border border-primary/20 rounded-full" : "w-12 h-12 border-2 border-primary rounded-full"
                        )}>
                            <Plane className="w-5 h-5 text-primary transform group-hover:rotate-45 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-500" />
                        </div>
                        <div className={cn("flex flex-col transition-all duration-500 origin-left", scrolled ? "scale-90" : "scale-100")}>
                            <span className="font-serif text-2xl font-bold leading-none tracking-wide text-primary">TRAVEL</span>
                            <div className={cn("flex items-center gap-1 transition-opacity", scrolled ? "hidden" : "flex")}>
                                <span className="font-serif text-lg leading-none tracking-widest text-primary/80">TRUST</span>
                                <div className="h-[1px] w-8 bg-primary/40 mt-1"></div>
                            </div>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                className={cn(
                                    "font-sans text-sm font-medium text-primary relative group overflow-hidden px-4 py-2 rounded-full transition-all",
                                    scrolled ? "hover:bg-primary/5" : ""
                                )}
                            >
                                <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                                    {link.name}
                                </span>
                                <span className="absolute inset-0 flex items-center justify-center translate-y-full transition-transform duration-300 group-hover:translate-y-0 text-primary font-bold">
                                    {link.name}
                                </span>
                            </Link>
                        ))}
                    </nav>

                    {/* CTA Button */}
                    <motion.div
                        className="hidden md:block"
                    >
                        <button className={cn(
                            "bg-primary text-white font-sans font-semibold rounded-full hover:bg-primary-dark transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-primary/20 relative overflow-hidden group",
                            scrolled ? "py-2 px-6 text-xs" : "py-3 px-8 text-sm"
                        )}>
                            <span className="relative z-10">Contact Me</span>
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                        </button>
                    </motion.div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden text-primary z-50"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </motion.header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
                        animate={{ opacity: 1, clipPath: "circle(150% at 100% 0%)" }}
                        exit={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="fixed inset-0 bg-secondary/95 backdrop-blur-3xl z-40 flex flex-col items-center justify-center gap-8"
                    >
                        {navLinks.map((link, i) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                className="font-serif text-4xl font-bold text-primary hover:text-primary-light transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 + (i * 0.1) }}
                                >
                                    {link.name}
                                </motion.div>
                            </Link>
                        ))}
                        <button className="bg-primary text-white font-sans text-lg font-semibold py-4 px-10 rounded-full mt-4">
                            Contact Me
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
