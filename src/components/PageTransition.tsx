import { motion } from 'framer-motion';
import { type ReactNode, useEffect } from 'react';

interface PageTransitionProps {
    children: ReactNode;
}

const PageTransition = ({ children }: PageTransitionProps) => {
    // Scroll to top when the new page mounts (after the previous one has exited)
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <motion.div
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-25%", opacity: 0 }} // Parallax exit (moves slower than entering page)
            transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1] // "Bezier" Ease for premium feel
            }}
            className="w-full bg-white min-h-screen shadow-[0_-20px_40px_rgba(0,0,0,0.2)]" // Shadow adds depth to the "card" sliding up
        >
            {children}
        </motion.div>
    );
};

export default PageTransition;
