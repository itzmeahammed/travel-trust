import PageTransition from '../components/PageTransition';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Send } from 'lucide-react';

const Contact = () => {
    return (
        <PageTransition>
            <div className="min-h-screen bg-primary flex items-center justify-center p-6 md:p-12">
                <div className="max-w-4xl w-full">

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                        className="text-white font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.6] md:leading-[1.6]"
                    >
                        <p>
                            Hello Travel Trust,
                        </p>
                        <p className="mt-8">
                            My name is <Input placeholder="your name" />.
                        </p>
                        <p>
                            I'm dreaming of a trip to <Input placeholder="destination" /> for about <Input placeholder="number of days" width="w-32 md:w-48" />.
                        </p>
                        <p>
                            My budget is roughly <Input placeholder="$ amount" width="w-40 md:w-60" />.
                        </p>
                        <p className="mt-8">
                            You can reach me at <Input placeholder="your email" type="email" /> to start planning.
                        </p>
                        <p className="mt-8 text-white/50 text-2xl md:text-4xl">
                            Any other details?
                        </p>
                        <div className="relative mt-2">
                            <input
                                className="w-full bg-transparent border-b-2 border-white/20 text-white placeholder-white/20 focus:outline-none focus:border-white transition-all pb-2 font-sans font-light text-xl md:text-2xl"
                                placeholder="Type your message here..."
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="mt-20 flex justify-end"
                    >
                        <button className="bg-white text-primary rounded-full px-12 py-6 font-bold text-lg md:text-xl tracking-widest uppercase hover:bg-stone-200 transition-colors flex items-center gap-4 hover:gap-6 group shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)]">
                            Launch Request
                            <Send className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </motion.div>

                </div>
            </div>
        </PageTransition>
    );
};

const Input = ({ placeholder, width = "w-60 md:w-96", type = "text" }: { placeholder: string, width?: string, type?: string }) => {
    const [focused, setFocused] = useState(false);

    return (
        <span className="inline-block relative mx-2 align-baseline">
            <input
                type={type}
                className={`bg-transparent border-b-2 ${focused ? 'border-accent' : 'border-white/30'} text-accent placeholder-white/30 text-center focus:outline-none transition-all duration-300 ${width}`}
                placeholder={placeholder}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
            />
            {/* Animated Underline */}
            <span className={`absolute bottom-0 left-0 h-[2px] bg-accent transition-all duration-500 ease-out ${focused ? 'w-full' : 'w-0'}`} />
        </span>
    );
};

export default Contact;
