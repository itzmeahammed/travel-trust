import { motion } from 'framer-motion';
import statsPalm from '../assets/stats_palm.png';

const stats = [
    { value: '2.4 K', label: 'GUIDED SUCCESSFULLY' },
    { value: '17+', label: 'YEARS EXPERIENCES' },
    { value: '97%', label: 'TOURIST SATISFACTION' },
];

const StatsAndQuotes = () => {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Palm Tree Image - Left */}
                <motion.div
                    initial={{ opacity: 0, x: -50, rotate: -5 }}
                    whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="relative h-[600px] flex items-center justify-center md:justify-start"
                >
                    {/* Using the isolated palm tree on white background */}
                    <img
                        src={statsPalm}
                        alt="Palm Tree"
                        className="h-full object-contain origin-bottom-left"
                    />
                </motion.div>

                {/* Quote and Stats - Right */}
                <div className="flex flex-col justify-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="mb-16"
                    >
                        <span className="text-6xl text-primary font-serif italic opacity-30">“</span>
                        <h3 className="font-serif text-3xl md:text-4xl text-primary leading-snug mb-6 -mt-8 relative z-10">
                            TRAVEL CHANGES YOU. AS YOU MOVE THROUGH THIS LIFE AND THIS WORLD YOU CHANGE THINGS SLIGHTLY, YOU LEAVE MARKS BEHIND, HOWEVER SMALL. AND IN RETURN, LIFE — AND TRAVEL — LEAVES MARKS ON YOU.
                        </h3>
                        <div className="flex items-center gap-4">
                            <div className="flex flex-col">
                                <strong className="text-primary font-bold">Abraham</strong>
                                <span className="text-primary/60 text-sm">CEO, Adamand</span>
                            </div>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-3 gap-8 border-t border-primary/10 pt-12">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 + (index * 0.1) }}
                                viewport={{ once: true }}
                                className="text-center md:text-left"
                            >
                                <div className="font-serif text-4xl md:text-5xl text-primary mb-2">
                                    {stat.value}
                                </div>
                                <div className="font-sans text-xs md:text-sm tracking-widest text-primary/70 uppercase">
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default StatsAndQuotes;
