

const Footer = () => {
    return (
        <footer className="bg-secondary py-12 border-t border-primary/10">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-xs font-sans text-primary/60">
                    Proudly Desinged & Developed by JR WEB
                </div>

                <div className="flex items-center gap-8">
                    {['FACEBOOK', 'TWITTER', 'INSTAGRAM'].map((social) => (
                        <a key={social} href="#" className="text-xs font-bold tracking-widest text-primary hover:text-primary-light transition-colors relative after:content-['|'] after:absolute after:-right-4 last:after:hidden">
                            {social}
                        </a>
                    ))}
                </div>

                <div className="text-xs font-sans text-primary/60 cursor-pointer hover:text-primary transition-colors">
                    Go Top ↑
                </div>
            </div>
        </footer>
    );
};

export default Footer;
