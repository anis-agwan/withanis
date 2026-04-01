import { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle'; // <--- Import this

const navLinks = [
    { name: 'About', url: '#about' },
    { name: 'Experience', url: '#jobs' },
    { name: 'Projects', url: '#projects' },
    { name: 'Contact', url: '#contact' },
];

const Navbar = () => {
    const [show, setShow] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [shadow, setShadow] = useState(false);

    // Logic to hide/show navbar on scroll
    const controlNavbar = () => {
        if (typeof window !== 'undefined') {
            if (window.scrollY > lastScrollY && window.scrollY > 100) {
                // Scrolling DOWN -> Hide
                setShow(false);
            } else {
                // Scrolling UP -> Show
                setShow(true);
            }

            // Add shadow only when not at the very top
            if (window.scrollY > 10) {
                setShadow(true);
            } else {
                setShadow(false);
            }

            setLastScrollY(window.scrollY);
        }
    };

    useEffect(() => {
        if (typeof window !== 'undefined') {
            window.addEventListener('scroll', controlNavbar);
            return () => {
                window.removeEventListener('scroll', controlNavbar);
            };
        }
    }, [lastScrollY]);

    return (
        <nav class="fixed top-0 w-full z-40 transition-all duration-300 border-b border-white/10 dark:border-white/5 bg-white/80 dark:bg-[#0B1120]/80 backdrop-blur-md">
            <div class="max-w-6xl mx-auto px-6 py-0 flex justify-between items-center">
                {/* Logo / Home Link */}
                <a href="/withanis/" className="hover:-translate-y-1 transition-transform">
                    <img src="/logo_bg_wo.png" alt="Anis Agwan" className="h-16 w-auto rounded-full" />
                </a>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    <ol className="flex gap-8 list-none m-0">
                        {navLinks.map((link, i) => (
                            <li key={i} className="font-mono text-sm">
                                <span className="text-neo-primary mr-1">0{i + 1}.</span>
                                <a href={link.url} className="text-neo-text font-bold hover:text-neo-secondary transition-colors">
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ol>

                    <ThemeToggle />  {/* <--- Added here */}

                    {/* Resume Button */}
                    <a
                        href="https://drive.google.com/file/d/1Lj3nTR4FEM0vxI9nGc8cypymxpJ2bRz0/preview"
                        // CHANGED: bg-white -> bg-neo-bg
                        className="px-4 py-2 bg-neo-bg border-2 border-neo-border text-neo-primary font-mono text-sm font-bold rounded-neo shadow-neo-sm hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-neo transition-all"
                    >
                        Resume
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;