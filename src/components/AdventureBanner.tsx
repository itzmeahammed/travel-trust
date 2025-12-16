import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import hikerImg from '../assets/adventure_hiker_peak.png';

const AdventureBanner = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);


    return (
        <section ref={ref} className="relative h-[110vh] w-full overflow-hidden flex flex-col items-center justify-center">

            {/* Background Parallax Image */}
            <motion.div style={{ y }} className="absolute inset-0 z-0">
                <img
                    src={hikerImg}
                    alt="Adventure"
                    className="w-full h-[120%] object-cover object-center"
                />

                {/* Cloud/Mist Gradient Mask for bottom fade */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/90" />
                <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white to-transparent" />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 w-full max-w-[1440px] px-6 md:px-12 flex flex-col items-center text-center h-full justify-center mt-20">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl text-primary leading-tight mb-8 drop-shadow-sm">
                        TAKE AN <br /> ADVENTURE FEEL <br /> WITH ME
                    </h2>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-primary text-white font-sans text-sm md:text-base font-bold py-4 px-12 rounded-full shadow-2xl hover:bg-primary/90 transition-colors"
                    >
                        Contact Me
                    </motion.button>
                </motion.div>
            </div>

            {/* Footer Elements pinned to bottom */}
            <div className="absolute bottom-10 left-0 right-0 z-20 px-6 md:px-12 w-full max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center text-[10px] md:text-xs font-bold tracking-widest text-primary/60 uppercase">
                <div className="mb-4 md:mb-0">
                    Proudly Designed & Developed by JR WEB
                </div>

                <div className="flex gap-8 mb-4 md:mb-0">
                    <a href="#" className="hover:text-primary transition-colors">Facebook</a>
                    <span className="text-primary/30">|</span>
                    <a href="#" className="hover:text-primary transition-colors">Twitter</a>
                    <span className="text-primary/30">|</span>
                    <a href="#" className="hover:text-primary transition-colors">Instagram</a>
                </div>

                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="hover:text-primary transition-colors cursor-pointer"
                >
                    Go Top ↑
                </button>
            </div>
        </section>
    );
};

export default AdventureBanner;
