import PageTransition from '../components/PageTransition';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import img1 from '../assets/gallery_hiking.png';
import img2 from '../assets/gallery_arch.png';
import img3 from '../assets/gallery_cliffs.png';
import img4 from '../assets/gallery_road.png';

const stories = [
    { title: "LOST IN THE ALPS", date: "Dec 12", img: img1, snippet: "'The air gets thin up here,' he said. I wasn't listening. I was looking at the way the light hit the glacier." },
    { title: "DESERT SILENCE", date: "Nov 28", img: img2, snippet: "There is a sound to silence. In Utah, it hums. A low frequency vibration that settles in your bones." },
    { title: "CLIFFS OF MOHER", date: "Nov 15", img: img3, snippet: "The Atlantic doesn't ask permission. It takes what it wants. The cliffs stand as a testament to stubbornness." },
    { title: "ROUTE 66 DREAMS", date: "Oct 30", img: img4, snippet: "Neon signs buzzing in the twilight. The smell of asphalt and old coffee. The ghost of America." },
];

const Blog = () => {
    const containerRef = useRef(null);
    const { scrollY } = useScroll();

    // Dual Stream Parallax
    // Left Column (Text): Moves Slower, feels 'heavy'
    const yLeft = useTransform(scrollY, [0, 2000], [0, 200]);

    // Right Column (Images): Moves Faster, feels 'light' or moves 'up' relative to scroll
    const yRight = useTransform(scrollY, [0, 2000], [0, -400]);

    return (
        <PageTransition>
            <div ref={containerRef} className="pt-32 min-h-[200vh] bg-stone-50 overflow-hidden">
                <div className="px-6 md:px-12 max-w-7xl mx-auto">
                    <h1 className="font-serif text-[10vw] leading-none text-primary/10 fixed top-40 left-0 right-0 text-center pointer-events-none z-0">
                        CHRONICLES
                    </h1>

                    <div className="relative z-10 flex flex-col md:flex-row gap-12 mt-20">

                        {/* Left Column - Text Focus */}
                        <motion.div style={{ y: yLeft }} className="w-full md:w-1/2 flex flex-col gap-32 pt-20">
                            {stories.map((story, i) => (
                                <div key={i} className="bg-white p-12 rounded-[2rem] shadow-xl border border-primary/5">
                                    <div className="text-primary/40 font-serif italic mb-4">{story.date}</div>
                                    <h2 className="font-serif text-5xl text-primary mb-8 hover:text-accent transition-colors cursor-pointer">{story.title}</h2>
                                    <p className="font-sans text-primary/70 text-lg leading-relaxed font-light">
                                        {story.snippet}
                                    </p>
                                    <div className="w-12 h-[1px] bg-primary/20 mt-8" />
                                </div>
                            ))}
                        </motion.div>

                        {/* Right Column - Image Focus */}
                        <motion.div style={{ y: yRight }} className="w-full md:w-1/2 flex flex-col gap-12">
                            <div className="h-[20vh] md:block hidden" /> {/* Spacer to offset start */}
                            {stories.map((story, i) => (
                                <div key={i} className="relative h-[600px] rounded-[2rem] overflow-hidden group">
                                    <img src={story.img} alt={story.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                                    <div className="absolute top-8 right-8 bg-white/90 backdrop-blur rounded-full px-6 py-2 text-xs font-bold uppercase tracking-widest text-primary">
                                        Read Story
                                    </div>
                                </div>
                            ))}
                        </motion.div>

                    </div>
                </div>
            </div>
        </PageTransition>
    );
};

export default Blog;
