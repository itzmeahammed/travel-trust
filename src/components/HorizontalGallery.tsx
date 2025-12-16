import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { MapPin, Clock, DollarSign, Star } from 'lucide-react';
import img1 from '../assets/gallery_hiking.png';
import img2 from '../assets/gallery_arch.png';
import img3 from '../assets/gallery_cliffs.png';
import img4 from '../assets/gallery_road.png';
import img5 from '../assets/gallery_surf.png';

const galleryItems = [
    {
        id: 1,
        img: img1,
        title: "Mountain Peaks",
        desc: "Conquer the highest summits in a thrilling expedition that tests your limits and rewards you with breathtaking panoramic views.",
        number: "01",
        location: "Swiss Alps",
        days: "7 Days",
        cost: "$2,400",
        rating: "4.9"
    },
    {
        id: 2,
        img: img2,
        title: "Desert Arches",
        desc: "Witness timeless rock formations and experience the serene silence of the vast desert landscapes at sunset.",
        number: "02",
        location: "Utah, USA",
        days: "5 Days",
        cost: "$1,800",
        rating: "4.8"
    },
    {
        id: 3,
        img: img3,
        title: "Ocean Cliffs",
        desc: "Where the land meets the wild sea. Hike along rugged coastlines and feel the power of the ocean spray.",
        number: "03",
        location: "Ireland",
        days: "6 Days",
        cost: "$2,100",
        rating: "5.0"
    },
    {
        id: 4,
        img: img4,
        title: "Open Roads",
        desc: "Journey through the endless horizon on a classic road trip that defines freedom and exploration.",
        number: "04",
        location: "Route 66",
        days: "10 Days",
        cost: "$3,200",
        rating: "4.7"
    },
    {
        id: 5,
        img: img5,
        title: "Tropical Surf",
        desc: "Ride the waves of paradise and relax on pristine white sand beaches under the tropical sun.",
        number: "05",
        location: "Maldives",
        days: "8 Days",
        cost: "$4,500",
        rating: "4.9"
    }
];

const HorizontalGallery = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end']
    });

    return (
        <section ref={containerRef} className="relative h-[300vh] bg-stone-50">
            <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
                <div className="relative w-full max-w-6xl px-6 flex flex-col md:flex-row items-center justify-between gap-16">

                    {/* Text / Narrative Side */}
                    <div className="w-full md:w-5/12 flex flex-col justify-center min-h-[400px] relative">
                        {galleryItems.map((item, i) => (
                            <TextContent
                                key={item.id}
                                item={item}
                                index={i}
                                range={[i * 0.2, (i + 1) * 0.2]}
                                progress={scrollYProgress}
                            />
                        ))}
                    </div>

                    {/* 3D Card Stack */}
                    <div className="w-full md:w-1/2 h-[500px] md:h-[650px] relative perspective-1000">
                        {galleryItems.map((item, i) => {
                            return (
                                <Card
                                    key={item.id}
                                    item={item}
                                    index={i}
                                    progress={scrollYProgress}
                                    total={galleryItems.length}
                                />
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

const TextContent = ({ item, index, range, progress }: { item: any, index: number, range: [number, number], progress: MotionValue }) => {
    const opacity = useTransform(progress, [range[0], range[0] + 0.05, range[1] - 0.05, range[1]], [0, 1, 1, 0]);
    const y = useTransform(progress, [range[0], range[0] + 0.05, range[1] - 0.05, range[1]], [30, 0, 0, -30]);
    const blur = useTransform(progress, [range[0], range[0] + 0.05, range[1] - 0.05, range[1]], [10, 0, 0, 10]);

    // For the last item, keep it visible
    const isLast = index === 4;
    const finalOpacity = useTransform(progress, [range[0], range[0] + 0.05], [0, 1]);
    const finalY = useTransform(progress, [range[0], range[0] + 0.05], [30, 0]);
    const finalBlur = useTransform(progress, [range[0], range[0] + 0.05], [10, 0]);

    return (
        <motion.div
            style={{
                opacity: isLast ? finalOpacity : opacity,
                y: isLast ? finalY : y,
                filter: `blur(${isLast ? finalBlur : blur}px)`,
                position: 'absolute',
                width: '100%'
            }}
            className="flex flex-col gap-6"
        >
            <div className="flex items-center gap-4">
                <span className="font-serif text-6xl md:text-8xl text-primary/10 leading-none select-none">
                    {item.number}
                </span>
                <div className="h-px bg-primary/20 flex-grow" />
            </div>

            <h2 className="font-serif text-4xl md:text-6xl text-primary leading-[1.1]">
                {item.title}
            </h2>

            <p className="font-sans text-primary/60 text-base md:text-lg leading-relaxed">
                {item.desc}
            </p>

            {/* Enhanced Details Grid */}
            <div className="grid grid-cols-2 gap-y-6 gap-x-4 mt-4 border-t border-primary/10 pt-6">
                <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/5 rounded-full text-primary">
                        <MapPin size={18} />
                    </div>
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-primary/50 font-bold">Location</p>
                        <p className="font-serif text-lg text-primary">{item.location}</p>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/5 rounded-full text-primary">
                        <Clock size={18} />
                    </div>
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-primary/50 font-bold">Duration</p>
                        <p className="font-serif text-lg text-primary">{item.days}</p>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/5 rounded-full text-primary">
                        <DollarSign size={18} />
                    </div>
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-primary/50 font-bold">Cost</p>
                        <p className="font-serif text-lg text-primary">{item.cost}</p>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/5 rounded-full text-primary">
                        <Star size={18} />
                    </div>
                    <div>
                        <p className="text-[10px] uppercase tracking-widest text-primary/50 font-bold">Review</p>
                        <div className="flex items-center gap-1">
                            <p className="font-serif text-lg text-primary">{item.rating}</p>
                            <span className="text-xs text-primary/40">(2.4k)</span>
                        </div>
                    </div>
                </div>
            </div>

            <motion.button
                whileHover={{ x: 5 }}
                className="mt-4 w-max text-xs font-bold tracking-widest text-white bg-primary px-8 py-4 rounded-full shadow-lg hover:shadow-xl hover:bg-primary-light transition-all uppercase"
            >
                View Itinerary
            </motion.button>
        </motion.div>
    );
}

const Card = ({ item, index, progress, total }: { item: any, index: number, progress: MotionValue, total: number }) => {
    const step = 1 / total;
    const start = index * step;
    const end = start + step;

    const isLast = index === total - 1;

    const rotate = useTransform(progress, [start, end], [0, 5 * (index % 2 === 0 ? 1 : -1)]);
    const x = useTransform(progress, [start, end], [0, 100 * (index % 2 === 0 ? 1 : -1)]);
    const y = useTransform(progress, [start, end], [0, -600]);
    const opacity = useTransform(progress, [start, end - 0.1], [1, 0]);
    const scale = useTransform(progress, [start, end], [1, 0.8]);

    const incomingScale = useTransform(progress, [start - step, start], [0.9, 1]);

    return (
        <motion.div
            style={{
                zIndex: total - index,
                rotate: isLast ? 0 : rotate,
                x: isLast ? 0 : x,
                y: isLast ? 0 : y,
                opacity: isLast ? 1 : opacity,
                scale: index === 0 ? scale : (isLast ? incomingScale : incomingScale),
            }}
            className="absolute inset-0 origin-bottom"
        >
            <div className="w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl bg-white p-2">
                <div className="w-full h-full rounded-[2rem] overflow-hidden relative">
                    <img
                        src={item.img}
                        alt={item.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
            </div>
        </motion.div>
    );
};

export default HorizontalGallery;
