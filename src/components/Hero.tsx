import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { ArrowUpRight, Plane } from 'lucide-react';
import heroPalm from '../assets/hero_palm_circle.png';
import carouselGlacier from '../assets/carousel_glacier.png';

const Hero = () => {
    const containerRef = useRef(null);

    // Mouse Parallax Logic
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const springConfig = { damping: 25, stiffness: 150 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            mouseX.set((clientX / innerWidth - 0.5) * 40); // Move range -20 to 20
            mouseY.set((clientY / innerHeight - 0.5) * 40);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    // Scroll Parallax
    const { scrollY } = useScroll();
    const yText = useTransform(scrollY, [0, 500], [0, 200]);

    const rotateCircle = useTransform(scrollY, [0, 1000], [0, 360]);

    return (
        <section ref={containerRef} className="relative min-h-[110vh] w-full bg-secondary overflow-hidden pt-36 pb-20 px-6 md:px-12 flex flex-col items-center justify-center">

            <div className="relative z-10 max-w-[1440px] w-full mx-auto grid grid-cols-12 gap-y-8 md:gap-y-0">

                {/* Intro Line - Positioned to side */}
                <div className="col-span-12 md:col-start-4 md:col-span-6 text-center md:text-left relative z-20 mb-4 md:mb-0">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="font-serif text-lg md:text-2xl text-primary/80 leading-tight md:translate-x-12"
                    >
                        <p className="italic">HI, THIS IS</p>
                        <p className="not-italic font-medium tracking-wide">LUKE MAKO</p>
                    </motion.div>
                </div>

                {/* Main Typography Stack */}
                <div className="col-span-12 relative z-20 flex flex-col items-center md:items-start w-full">
                    {/* Row 1: YOUR (and Image) */}
                    <div className="w-full relative flex flex-col md:flex-row items-center md:items-end justify-center md:justify-start">
                        <motion.h1
                            style={{ y: yText }}
                            className="font-serif text-[18vw] md:text-[11rem] leading-[0.85] text-primary tracking-tighter text-center md:text-left z-20"
                        >
                            <span className="inline-block overflow-hidden">
                                <motion.span
                                    initial={{ y: "100%" }}
                                    animate={{ y: 0 }}
                                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                    className="block"
                                >
                                    YOUR
                                </motion.span>
                            </span>
                        </motion.h1>

                        {/* Floating Tropical Image */}
                        <motion.div
                            style={{ x: springX, y: springY, rotate: 5 }}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.8, type: "spring", stiffness: 200, damping: 20 }}
                            className="w-24 h-24 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-primary/20 md:ml-12 mb-4 md:mb-12 shadow-2xl shrink-0 z-10"
                        >
                            <img src={heroPalm} alt="Tropical" className="w-full h-full object-cover scale-110" />
                        </motion.div>
                    </div>

                    {/* Row 2: TRUSTED TOUR */}
                    <div className="w-full text-center md:text-left z-20">
                        <motion.h1
                            style={{ y: yText }}
                            className="font-serif text-[13.5vw] md:text-[11rem] leading-[0.8] text-primary tracking-tighter whitespace-nowrap"
                        >
                            <span className="inline-block overflow-hidden">
                                <motion.span
                                    initial={{ y: "100%" }}
                                    animate={{ y: 0 }}
                                    transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                                    className="block"
                                >
                                    TRUSTED TOUR
                                </motion.span>
                            </span>
                        </motion.h1>
                    </div>

                    {/* Row 3: GUIDER */}
                    <div className="w-full flex flex-col md:flex-row justify-center md:justify-between items-center md:items-end relative z-20">
                        <motion.h1
                            style={{ y: yText }}
                            className="font-serif text-[18vw] md:text-[11rem] leading-[0.8] text-primary tracking-tighter text-center md:text-left"
                        >
                            <span className="inline-block overflow-hidden">
                                <motion.span
                                    initial={{ y: "100%" }}
                                    animate={{ y: 0 }}
                                    transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                                    className="block"
                                >
                                    GUIDER
                                </motion.span>
                            </span>
                        </motion.h1>

                        {/* Watch Video Circle - Interactive */}
                        <motion.div
                            style={{ x: useTransform(springX, val => val * -1.5), y: useTransform(springY, val => val * -1.5) }}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 1, type: "spring" }}
                            className="relative z-30 mt-8 md:mt-0 md:mb-8 md:mr-20 shrink-0"
                        >
                            <div className="relative w-24 h-24 md:w-32 md:h-32 bg-primary rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-300 shadow-2xl group">
                                <motion.svg
                                    style={{ rotate: rotateCircle }}
                                    className="absolute w-full h-full"
                                    viewBox="0 0 100 100"
                                >
                                    <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="transparent" />
                                    <text fill="white" fontSize="10.5" letterSpacing="2" fontWeight="bold">
                                        <textPath href="#circlePath" startOffset="0%">
                                            WATCH VIDEO • WATCH VIDEO •
                                        </textPath>
                                    </text>
                                </motion.svg>
                                <ArrowUpRight className="text-white w-8 h-8 md:w-10 md:h-10 transform group-hover:rotate-45 transition-transform duration-300" />
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Bottom Graphic Section */}
                <div className="col-span-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-end mt-8 md:mt-0 z-10">
                    {/* Plane Path SVG */}
                    <div className="col-span-12 md:col-span-7 relative h-32 md:h-48">
                        <svg className="w-full h-full overflow-visible" viewBox="0 0 500 150" preserveAspectRatio="none">
                            {/* The curved path */}
                            <path
                                id="flightPath"
                                d="M 20,40 Q 250,200 480,80"
                                fill="none"
                                stroke="#0A4D4E"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                            />
                            {/* The Plane */}
                            <motion.g
                                style={{
                                    offsetPath: "path('M 20,40 Q 250,200 480,80')",
                                    offsetDistance: "0%"
                                }}
                                animate={{ offsetDistance: "100%" }}
                                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                            >
                                <Plane className="text-primary w-6 h-6 md:w-8 md:h-8 -rotate-45" fill="#0A4D4E" />
                            </motion.g>
                        </svg>
                        <div className="absolute top-[85%] left-[40%] md:left-[45%] text-[10px] md:text-xs font-bold tracking-[0.2em] text-primary">SCROLL NOW</div>
                    </div>

                    {/* Description Image/Text */}
                    <div className="col-span-12 md:col-span-5 flex items-center justify-center md:justify-start gap-6 pl-0 md:pl-0">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                            className="w-24 h-16 md:w-32 md:h-20 rounded-full overflow-hidden border border-primary/20 shrink-0"
                        >
                            <img src={carouselGlacier} alt="Scenery" className="w-full h-full object-cover" />
                        </motion.div>
                        <div className="flex flex-col items-start gap-2">
                            <p className="font-sans text-primary/80 text-xs md:text-sm leading-relaxed max-w-xs">
                                A trusted travel guider based in Switzerland and working.
                            </p>
                            <a href="#" className="text-xs font-bold tracking-widest text-primary border-b border-primary pb-1 hover:text-primary-light transition-colors uppercase">
                                Know More
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;
