import PageTransition from '../components/PageTransition';
import { motion } from 'framer-motion';
import { useState } from 'react';
import img1 from '../assets/gallery_hiking.png';
import img2 from '../assets/gallery_cliffs.png';
import img3 from '../assets/gallery_arch.png';
import img4 from '../assets/gallery_road.png';

const About = () => {
    const [activeSection, setActiveSection] = useState("EST. 2015");


    return (
        <PageTransition>
            <div className="bg-stone-50 min-h-screen text-primary selection:bg-primary selection:text-white">
                <div className="flex flex-col md:flex-row">

                    {/* Left Sticky Indicator - "Smart" Minimalist UI */}
                    <div className="md:w-1/2 h-[50vh] md:h-screen sticky top-0 flex items-center justify-center p-12 border-b md:border-b-0 md:border-r border-primary/10">
                        <motion.div
                            key={activeSection}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            className="text-center"
                        >
                            <h2 className="font-serif text-6xl md:text-9xl text-primary">{activeSection}</h2>
                            <p className="font-sans text-xs uppercase tracking-[0.5em] mt-6 opacity-40">The Narrative</p>
                        </motion.div>
                    </div>

                    {/* Right Scrolling Content - "Deep" Content */}
                    <div className="md:w-1/2">
                        <Section
                            onVisible={() => setActiveSection("EST. 2015")}
                            content="We didn't start as a company. We started as a group of friends who got lost in the Andes and refused to ask for directions."
                        />
                        <Section
                            onVisible={() => setActiveSection("MISSION")}
                            content="To reclaim the art of getting lost. In a world of GPS and strict itineraries, we offer the luxury of the unknown."
                        />
                        <Section
                            onVisible={() => setActiveSection("FUTURE")}
                            content="Sustainability isn't a buzzword. It's survival. We leave places wilder than we found them."
                        />

                        {/* Interactive Team Roll Call */}
                        <div className="min-h-screen p-12 md:p-24 flex flex-col justify-center relative" onMouseEnter={() => setActiveSection("THE TEAM")}>
                            <h3 className="text-xs font-bold uppercase tracking-widest opacity-40 mb-12">Roll Call</h3>
                            <div className="space-y-8 relative z-10">
                                <TeamItem name="Alex Morgan" role="Founder" img={img1} />
                                <TeamItem name="Sarah Chen" role="Head Guide" img={img2} />
                                <TeamItem name="David Ross" role="Alpinist" img={img3} />
                                <TeamItem name="Elena V." role="Logistics" img={img4} />
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </PageTransition>
    );
};

const Section = ({ content, onVisible }: any) => {
    return (
        <motion.div
            onViewportEnter={onVisible}
            viewport={{ margin: "-50% 0px -50% 0px" }} // Trigger when center of screen
            className="min-h-screen flex items-center p-12 md:p-24"
        >
            <p className="font-serif text-3xl md:text-5xl leading-tight text-primary/90">
                {content}
            </p>
        </motion.div>
    );
};

const TeamItem = ({ name, role, img }: any) => {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            className="relative cursor-pointer group"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <div className="flex items-baseline justify-between py-4 border-b border-primary/10 group-hover:border-primary transition-colors">
                <h4 className="font-serif text-4xl md:text-6xl text-primary/50 group-hover:text-primary transition-colors">{name}</h4>
                <span className="font-sans text-xs uppercase tracking-widest opacity-40 group-hover:opacity-100 transition-opacity">{role}</span>
            </div>

            {/* Floating Reveal Image */}
            <motion.div
                className="fixed top-1/2 left-0 md:left-[25%] -translate-x-1/2 -translate-y-1/2 w-[300px] h-[400px] pointer-events-none z-50 rounded shadow-2xl overflow-hidden hidden md:block" // Hidden on mobile for simplicity
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.8, rotate: hovered ? -2 : 0 }}
                transition={{ duration: 0.3 }}
            >
                <img src={img} className="w-full h-full object-cover" alt={name} />
            </motion.div>
        </div>
    );
};

export default About;
