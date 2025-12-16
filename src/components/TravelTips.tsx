import { motion } from 'framer-motion';
import img1 from '../assets/gallery_cliffs.png'; // Using available assets as placeholders for tips
import img2 from '../assets/gallery_surf.png';

const tips = [
    {
        id: 1,
        date: 'November 8, 2023',
        title: 'PERFECT FEATURE COMPARISON TABLE',
        image: img1,
        link: '#'
    },
    {
        id: 2,
        date: 'November 8, 2023',
        title: 'A INSIDE THE SOUTHEAST WEB COMMUNITY',
        image: img2,
        link: '#'
    },
];

const TravelTips = () => {
    return (
        <section className="py-24 bg-white px-6 md:px-12">
            <div className="max-w-[1400px] mx-auto">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="font-serif text-5xl md:text-6xl text-primary"
                    >
                        TRAVEL TIPS
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-16">
                    {tips.map((tip, index) => (
                        <motion.div
                            key={tip.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="relative group cursor-pointer"
                        >
                            {/* Image Container */}
                            <div className="h-[400px] md:h-[500px] rounded-[2rem] overflow-hidden relative z-0">
                                <img
                                    src={tip.image}
                                    alt={tip.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                            </div>

                            {/* Floating Content Box */}
                            <div className="absolute bottom-8 left-8 right-8 bg-[#E6F4F1] p-8 rounded-xl shadow-lg z-10 transition-transform duration-500 group-hover:-translate-y-2">
                                <div className="flex items-center gap-3 text-[10px] md:text-xs font-bold text-primary/60 tracking-wider uppercase mb-3">
                                    <span>{tip.date}</span>
                                    <span className="w-px h-3 bg-primary/20" />
                                    <span>No Comments</span>
                                </div>

                                <h3 className="font-serif text-2xl text-primary mb-6 leading-tight">
                                    {tip.title}
                                </h3>

                                <a href={tip.link} className="text-xs font-bold text-primary tracking-widest border-b border-primary/30 pb-1 hover:border-primary transition-colors uppercase">
                                    Read More
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="flex justify-center">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-primary text-white text-xs font-bold tracking-widest py-4 px-10 rounded-full shadow-xl hover:bg-primary/90 transition-all uppercase"
                    >
                        Brows All
                    </motion.button>
                </div>
            </div>
        </section>
    );
};

export default TravelTips;
