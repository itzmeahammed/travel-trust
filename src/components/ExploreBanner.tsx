import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import exploreBg from '../assets/explore_banner_bg.png';

const ExploreBanner = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Parallax effect for the background image
    const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);

    const activities = ["Parasailing", "Mountain", "Skydiving", "Hiking"];

    return (
        <section ref={containerRef} className="relative h-[85vh] w-full overflow-hidden">
            {/* Background Image with Parallax */}
            <motion.div
                style={{ y, scale }}
                className="absolute inset-0 z-0"
            >
                <img
                    src={exploreBg}
                    alt="Tropical Paradise"
                    className="w-full h-full object-cover"
                />
                {/* Overlay for readability - slight gradient from bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            </motion.div>

            {/* Content Container */}
            <div className="relative z-10 w-full h-full max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center md:items-end justify-between pb-20 md:pb-32">

                {/* Left Side: Main Title */}
                <div className="w-full md:w-1/2 pt-32 md:pt-0 text-center md:text-left">
                    <motion.h2
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        viewport={{ once: true }}
                        className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-[0.9] tracking-tight drop-shadow-lg"
                    >
                        EXPLORE THE <br />
                        <span className="italic font-light opacity-90">BEAUTIFUL</span> <br />
                        WORLD
                    </motion.h2>
                </div>

                {/* Right Side: Description & Activities */}
                <div className="w-full md:w-1/3 flex flex-col items-center md:items-start gap-8 mt-12 md:mt-0">
                    <motion.p
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="font-sans text-white/90 text-sm md:text-base leading-relaxed drop-shadow-md text-center md:text-left"
                    >
                        I'm inspiring adventures, beautiful locations and timeless experiences.
                        My team of travel experts are ready to craft your next unforgettable holiday.
                    </motion.p>

                    {/* Activity Tags */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        viewport={{ once: true }}
                        className="grid grid-cols-2 gap-x-8 gap-y-2"
                    >
                        {activities.map((activity, index) => (
                            <motion.span
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.6 + (index * 0.1) }}
                                viewport={{ once: true }}
                                className="text-white/80 text-xs md:text-sm font-medium tracking-wider hover:text-white cursor-default transition-colors"
                            >
                                {activity}
                            </motion.span>
                        ))}
                    </motion.div>
                </div>

            </div>
        </section>
    );
};

export default ExploreBanner;
