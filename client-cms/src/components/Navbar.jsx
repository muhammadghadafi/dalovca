import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import Toastify from "toastify-js";

export default function Navbar() {
    const navigate = useNavigate();
    const [isScrolled, setIsScrolled] = useState(false);
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const isAdmin = user?.role === "Admin";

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

    function handleLogout() {
        localStorage.clear();
        navigate("/login");

        Toastify({
            text: "Logged out successfully.",
            duration: 3500,
            close: true,
            gravity: "bottom",
            position: "right",
            stopOnFocus: true,
            style: {
                background: "#1A1A1A",
                color: "#FBF8F2",
                borderLeft: "4px solid #E0A96D",
                borderRadius: "0px",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.25)",
                padding: "14px 18px",
                fontSize: "13px",
                fontWeight: "500"
            }
        }).showToast();
    }

    return (
        <>
            <header
                className={`sticky top-0 z-50 transition-colors duration-[250ms] ease-in-out motion-reduce:transition-none ${isScrolled
                    ? "bg-[#1A1A1A]/75 backdrop-blur-md"
                    : "bg-[#1A1A1A]"
                    }`}
            >
                <nav
                    aria-label="CMS navigation"
                    className="flex h-16 items-center justify-between gap-6 px-[5vw] md:h-20"
                >
                    <div className="flex items-center gap-3">
                        <img
                            src="/logo-lengkung-halus.svg"
                            alt="Dalovca"
                            className="h-7 w-auto brightness-0 invert md:h-8"
                        />

                        <span className="bg-[#B5651D] px-2 py-1 text-[9px] font-bold uppercase tracking-[2px] text-[#FBF8F2]">
                            CMS
                        </span>
                    </div>

                    <div className="flex items-center gap-5 overflow-x-auto sm:gap-10">
                        <NavLink
                            to="/dashboard"
                            end
                            className={({ isActive }) =>
                                `whitespace-nowrap border-b-2 py-1 text-xs font-semibold uppercase tracking-[3px] transition-colors duration-300 ${isActive
                                    ? "border-[#E0A96D] text-[#E0A96D]"
                                    : "border-transparent text-white hover:text-[#E0A96D]"
                                }`
                            }
                        >
                            Products
                        </NavLink>

                        <NavLink
                            to="/categories"
                            className={({ isActive }) =>
                                `whitespace-nowrap border-b-2 py-1 text-xs font-semibold uppercase tracking-[3px] transition-colors duration-300 ${isActive
                                    ? "border-[#E0A96D] text-[#E0A96D]"
                                    : "border-transparent text-white hover:text-[#E0A96D]"
                                }`
                            }
                        >
                            Categories
                        </NavLink>

                        {isAdmin && (
                            <NavLink
                                to="/add-staff"
                                className={({ isActive }) =>
                                    `whitespace-nowrap border-b-2 py-1 text-xs font-semibold uppercase tracking-[3px] transition-colors duration-300 ${isActive
                                        ? "border-[#E0A96D] text-[#E0A96D]"
                                        : "border-transparent text-white hover:text-[#E0A96D]"
                                    }`
                                }
                            >
                                Add Staff
                            </NavLink>
                        )}

                        <button
                            onClick={handleLogout}
                            className="cursor-pointer whitespace-nowrap border border-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[3px] text-white transition-colors duration-300 hover:bg-white hover:text-[#1A1A1A]"
                        >
                            Logout
                        </button>
                    </div>
                </nav>
            </header>
        </>
    );
}