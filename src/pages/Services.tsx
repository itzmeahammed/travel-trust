import PageTransition from '../components/PageTransition';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import img1 from '../assets/gallery_hiking.png';
import img2 from '../assets/gallery_arch.png';
import img3 from '../assets/gallery_cliffs.png';
import img4 from '../assets/gallery_road.png';
import { ArrowRight, Mountain, Compass, Map, CheckCircle2 } from 'lucide-react';

const services = [
    {
        id: "01",
        title: "Expeditions",
        desc: "High-altitude challenges for the brave.",
        img: img1,
        icon: <Mountain size={40} />,
        features: ["7000m+ Peaks", "Oxygen Support", "Pro Logistics"]
    },
    {
        id: "02",
        title: "Exploration",
        desc: "Discovering the untouched wilderness.",
        img: img2,
        icon: <Compass size={40} />,
        features: ["Jungle Trekking", "Desert Crossing", "Remote Islands"]
    },
    {
        id: "03",
        title: "Guiding",
        desc: "Local experts sharing hidden history.",
        img: img3,
        icon: <Map size={40} />,
        features: ["Historian Guides", "Private Access", "Cultural Immersion"]
    },
    {
        id: "04",
        title: "Planning",
        desc: "Your dream itinerary, built by pros.",
        img: img4,
        icon: <CheckCircle2 size={40} />,
        features: ["Custom Routes", "24/7 Support", "Luxury Booking"]
    }
];

const ServicesPage = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    // Translate vertical scroll [0, 1] to horizontal offsets [0%, -300%] (for 4 panels)
    // Actually [0%, -75%] if we want to stop at the last one? 
    // No, index 0 is at 0%. Index 1 at -100%. Index 2 at -200%. Index 3 at -300%.
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-300%"]);

    return (
        <PageTransition>
            {/* Height must be tall enough to allow scroll. 4 panels -> 400vh or 500vh */}
            <div ref={targetRef} className="relative h-[500vh] bg-neutral-900">

                <div className="sticky top-0 h-screen overflow-hidden flex items-center">
                    <motion.div style={{ x }} className="flex">
                        {services.map((service) => (
                            <ServicePanel key={service.id} service={service} />
                        ))}
                    </motion.div>
                </div>

                {/* Optional Scroll Hint or UI overlay that stays fixed? */}
                <div className="fixed bottom-12 left-12 z-50 mix-blend-difference text-white pointer-events-none">
                    <div className="font-serif text-2xl">THE COLLECTION</div>
                    <div className="text-xs uppercase tracking-widest opacity-60">Scroll Down -&gt; Move Right</div>
                </div>

            </div>
        </PageTransition>
    );
};

const ServicePanel = ({ service }: any) => {
    return (
        <div className="w-screen h-screen relative flex-shrink-0 overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img src={service.img} className="w-full h-full object-cover brightness-[0.6] scale-105" alt={service.title} />
            </div>

            {/* Content Glass Card */}
            <div className="absolute inset-0 z-10 flex items-center justify-center p-6">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-12 md:p-20 rounded-[3rem] text-white max-w-4xl w-full hover:bg-white/20 transition-colors duration-500 shadow-2xl">
                    <div className="flex flex-col md:flex-row gap-12 items-start">

                        <div className="flex flex-col justify-between h-full gap-8">
                            <span className="font-serif text-6xl md:text-8xl opacity-30">{service.id}</span>
                            <div className="p-4 bg-white/20 rounded-full w-max">{service.icon}</div>
                        </div>

                        <div className="flex-1">
                            <h2 className="font-serif text-5xl md:text-7xl mb-6 leading-tight">{service.title}</h2>
                            <p className="font-sans text-xl md:text-2xl text-white/80 leading-relaxed max-w-lg mb-12">
                                {service.desc}
                            </p>

                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                                {service.features.map((f: string, i: number) => (
                                    <li key={i} className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-white/70">
                                        <div className="w-2 h-2 bg-accent rounded-full" /> {f}
                                    </li>
                                ))}
                            </ul>

                            <button className="bg-white text-primary px-10 py-4 rounded-full font-bold uppercase tracking-widest flex items-center gap-4 hover:gap-6 transition-all group">
                                View Packages <ArrowRight size={16} />
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default ServicesPage;
