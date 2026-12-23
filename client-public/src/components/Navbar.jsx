import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export default function Navbar({ isTransparent }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("");
    const navigate = useNavigate();

    const isSolid = !isTransparent || isScrolled || isMenuOpen;

    const menus = [
        { name: "Products", target: "SHOP" },
        { name: "Categories", target: "CATEGORIES" },
        { name: "About", target: "ABOUT" }
    ];

    useEffect(() => {
        function handleScrolled() {
            setIsScrolled(window.scrollY > 10);
        }

        handleScrolled();
        window.addEventListener("scroll", handleScrolled, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScrolled);
        };
    }, []);

    useEffect(() => {
        function handleKeyDown(e) {
            if (e.key === "Escape") {
                setIsMenuOpen(false);
            }
        }

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    useEffect(() => {
        if (!isTransparent) {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { rootMargin: "-40% 0px -55% 0px" }
        );

        ["HERO", "CATEGORIES", "SHOP", "ABOUT"].forEach((id) => {
            const element = document.getElementById(id);

            if (element) {
                observer.observe(element);
            }
        });

        return () => {
            observer.disconnect();
        };
    }, [isTransparent]);

    function handleNavigation(target) {
        setIsMenuOpen(false);

        if (window.location.pathname !== "/") {
            navigate("/");
        }

        const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        setTimeout(() => {
            document.getElementById(target)?.scrollIntoView({
                behavior: isReducedMotion ? "auto" : "smooth",
                block: "start"
            });
        }, 100);
    }

    return (
        <header className="fixed inset-x-0 top-0 z-50">
            <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 to-transparent transition-opacity duration-[250ms] ease-in-out motion-reduce:transition-none ${isSolid ? "opacity-0" : "opacity-100"}`}
            />

            <div
                className={`pointer-events-none absolute inset-0 bg-[#1A1A1A] transition-opacity duration-[250ms] ease-in-out motion-reduce:transition-none ${isSolid ? "opacity-100" : "opacity-0"}`}
            />

            <nav
                aria-label="Main navigation"
                className="relative flex h-16 items-center justify-between px-[5vw] md:h-20"
            >
                <button
                    type="button"
                    onClick={() => handleNavigation("HERO")}
                    className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E0A96D]"
                >
                    <img
                        src="/logo-lengkung-halus.svg"
                        alt="Dalovca"
                        className="h-7 w-auto brightness-0 invert md:h-8"
                    />
                </button>

                <ul className="hidden items-center gap-10 md:flex lg:gap-14">
                    {menus.map((menu) => (
                        <li key={menu.target}>
                            <button
                                type="button"
                                onClick={() => handleNavigation(menu.target)}
                                aria-current={activeSection === menu.target ? "true" : undefined}
                                className={`cursor-pointer border-b-2 py-1 text-xs font-semibold uppercase tracking-[3px] transition-colors duration-300 hover:text-[#E0A96D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E0A96D] motion-reduce:transition-none ${activeSection === menu.target
                                    ? "border-[#E0A96D] text-[#E0A96D]"
                                    : "border-transparent text-white"
                                    }`}
                            >
                                {menu.name}
                            </button>
                        </li>
                    ))}
                </ul>

                <button
                    type="button"
                    aria-label="Toggle menu"
                    aria-expanded={isMenuOpen}
                    aria-controls="MOBILE-MENU"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-1.5 border border-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E0A96D] md:hidden"
                >
                    <span className="h-[2px] w-5 bg-white" />
                    <span className="h-[2px] w-5 bg-white" />
                    <span className="h-[2px] w-5 bg-white" />
                </button>
            </nav>

            {isMenuOpen && (
                <ul
                    id="MOBILE-MENU"
                    className="relative border-t border-white/10 bg-[#1A1A1A] px-[5vw] pb-6 md:hidden"
                >
                    {menus.map((menu) => (
                        <li key={menu.target}>
                            <button
                                type="button"
                                onClick={() => handleNavigation(menu.target)}
                                className={`block w-full cursor-pointer border-b border-white/10 py-4 text-left text-sm font-semibold uppercase tracking-[3px] hover:text-[#E0A96D] focus-visible:outline-2 focus-visible:outline-[#E0A96D] ${activeSection === menu.target ? "text-[#E0A96D]" : "text-white"}`}
                            >
                                {menu.name}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </header>
    );
}