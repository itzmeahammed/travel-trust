import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import img1 from '../assets/carousel_portrait_1.png';
import img2 from '../assets/carousel_portrait_2.png';
import img3 from '../assets/carousel_portrait_3.png';
import img4 from '../assets/carousel_portrait_4.png';

const places = [
    {
        id: 1,
        title: 'GLACIER CANYON SEA',
        subtitle: 'Hatha yoga built on a harmonious balance',
        image: img1,
    },
    {
        id: 2,
        title: 'SIYANTIKA GLORY',
        subtitle: 'Hatha yoga built on a harmonious balance',
        image: img2,
    },
    {
        id: 3,
        title: 'GLACIER CANYON SEA',
        subtitle: 'Hatha yoga built on a harmonious balance',
        image: img3,
    },
    {
        id: 4,
        title: 'SIYANTIKA GLORY',
        subtitle: 'Hatha yoga built on a harmonious balance',
        image: img4,
    },
    {
        id: 5,
        title: 'GLACIER CANYON SEA',
        subtitle: 'Hatha yoga built on a harmonious balance',
        image: img1,
    },
];

const PlacesCarousel = () => {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    // Horizontal scroll logic tied to vertical scroll can be jarring for this specific UI layout 
    // where one side is static and other moves. 
    // The image shows a side-by-side layout. 
    // Let's implement a horizontal scroll section using framer-motion's drag for "awesome animation" feel
    // OR use the scrollYProgress to drive the X value of the carousel track if we pin the section.

    // Using sticky scroll approach for a premium feel.
    // The section will be pinned, and scrolling down will move the carousel left.

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-white">
            <div className="sticky top-0 h-screen flex items-center overflow-hidden">
                <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-center h-full">

                    {/* Left Content - Static */}
                    <div className="hidden md:flex flex-col col-span-4 gap-8 z-10 bg-white/50 backdrop-blur-[2px] p-6 rounded-2xl">
                        <div className="flex flex-col items-start gap-4">
                            <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase border-b border-primary/20 pb-1">Tour Places</span>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8 }}
                                className="font-serif text-5xl md:text-6xl text-primary leading-tight"
                            >
                                BEST <br />
                                PLACES IN <br />
                                MY LAND
                            </motion.h2>
                            <p className="font-sans text-primary/70 text-sm leading-relaxed max-w-xs">
                                Explore most beautiful places for travel headquartered in passion to do things differently.
                            </p>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-primary text-white text-xs font-bold tracking-widest py-4 px-8 rounded-full shadow-xl hover:shadow-2xl transition-all uppercase mt-4"
                            >
                                Explore More
                            </motion.button>
                        </div>
                    </div>

                    {/* Right Content - Horizontally Scrolling Carousel */}
                    <div className="col-span-12 md:col-span-8 h-[70vh] flex items-center">
                        <motion.div
                            style={{ x }}
                            className="flex gap-8 pl-4"
                        >
                            {places.map((place, index) => (
                                <PlaceCard key={index} place={place} />
                            ))}
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
};

const PlaceCard = ({ place }: { place: any }) => {
    return (
        <motion.div
            className="relative h-[500px] w-[320px] shrink-0 rounded-[2rem] overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500"
            whileHover={{ y: -10 }}
        >
            <img
                src={place.image}
                alt={place.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

            {/* Content */}
            <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                <h3 className="font-serif text-3xl leading-none mb-3 translate-y-2 group-hover:translate-y-0 transition-transform duration-300 uppercase">
                    {place.title.split(' ').map((word: string, i: number) => (
                        <span key={i} className="block">{word}</span>
                    ))}
                </h3>
                <p className="font-sans text-xs text-white/70 mb-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    {place.subtitle}
                </p>

                <button className="w-max flex items-center gap-2 text-xs font-bold uppercase tracking-widest border border-white/30 rounded-full px-5 py-2 hover:bg-white hover:text-primary transition-colors duration-300 backdrop-blur-sm">
                    Details <ArrowRight size={14} />
                </button>
            </div>
        </motion.div>
    );
}

export default PlacesCarousel;
