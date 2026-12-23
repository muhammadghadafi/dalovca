import { useState } from "react";
import axios from "axios";
import { Navigate, useNavigate } from "react-router";
import Toastify from "toastify-js";
import Button from "../components/Button";
import baseUrl from "../constants/baseUrl";

export default function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    function showNotification(text, type = "error") {
        Toastify({
            text,
            duration: 3500,
            close: true,
            gravity: "bottom",
            position: "right",
            stopOnFocus: true,
            style: {
                background: "#1A1A1A",
                color: "#FBF8F2",
                borderLeft: `4px solid ${type === "success" ? "#E0A96D" : "#D9534F"}`,
                borderRadius: "0px",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.25)",
                padding: "14px 18px",
                fontSize: "13px",
                fontWeight: "500"
            }
        }).showToast();
    }

    async function handleLogin(e) {
        e.preventDefault();

        if (!email.trim()) {
            showNotification("Email is required.");
            return;
        }

        if (!password) {
            showNotification("Password is required.");
            return;
        }

        setLoading(true);

        try {
            const { data } = await axios.post(
                `${baseUrl}/apis/auth/login`,
                { email, password }
            );

            localStorage.setItem("token", data.data.token);
            localStorage.setItem("user", JSON.stringify(data.data.user));

            showNotification("Succeed login", "success");
            navigate("/dashboard");
        } catch (error) {
            showNotification(
                error.response?.data?.data?.message ||
                error.response?.data?.message ||
                "Login failed. Please check your email and password."
            );
        } finally {
            setLoading(false);
        }
    }

    if (localStorage.getItem("token")) {
        return <Navigate to="/dashboard" />;
    }

    return (
        <>
            <main className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
                <div className="relative hidden overflow-hidden lg:block">
                    <img
                        src="/hero.jpg"
                        alt="Dalovca leather patch on green canvas workwear"
                        className="absolute inset-0 h-full w-full object-cover object-[75%_center]"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
                    <div className="absolute bottom-0 left-0 p-14">
                        <p className="text-xs font-semibold uppercase tracking-[5px] text-[#E0A96D]">
                            Internal Dashboard
                        </p>

                        <h1 className="mt-5 font-[Oswald] text-6xl font-bold uppercase leading-[0.95] text-white xl:text-7xl">
                            Built to work.
                            <span className="block text-[#E0A96D]">Made to last.</span>
                        </h1>

                        <p className="mt-6 max-w-md text-sm leading-7 text-white/75">
                            Manage products, categories, and staff for the Dalovca store.
                        </p>
                    </div>
                </div>

                <div className="flex items-center justify-center bg-[#FBF8F2] px-5 py-16 sm:px-10">
                    <div className="w-full max-w-md">
                        <img
                            src="/logo-lengkung-halus.svg"
                            alt="Dalovca"
                            className="h-10 w-auto"
                        />

                        <p className="mt-12 text-xs font-semibold uppercase tracking-[4px] text-[#B5651D]">
                            Staff Only
                        </p>

                        <h2 className="mt-3 font-[Oswald] text-4xl font-bold uppercase text-[#1A1A1A]">
                            Sign In
                        </h2>

                        <p className="mt-3 text-sm text-[#6B655C]">
                            Use your admin or staff account to access the CMS.
                        </p>

                        <form onSubmit={handleLogin} className="mt-10 space-y-6">
                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-xs font-semibold uppercase tracking-[2px] text-[#1A1A1A]"
                                >
                                    Email Address
                                </label>

                                <input
                                    id="email"
                                    type="text"
                                    inputMode="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    autoComplete="email"
                                    className="h-14 w-full border border-[#E5DED2] bg-white px-5 text-sm text-[#1A1A1A] outline-none transition-colors focus:border-[#1A1A1A]"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="password"
                                    className="mb-2 block text-xs font-semibold uppercase tracking-[2px] text-[#1A1A1A]"
                                >
                                    Password
                                </label>

                                <input
                                    id="password"
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    className="h-14 w-full border border-[#E5DED2] bg-white px-5 text-sm text-[#1A1A1A] outline-none transition-colors focus:border-[#1A1A1A]"
                                />
                            </div>

                            <div className="pt-2">
                                <Button
                                    buttonName={loading ? "Signing In..." : "Sign In"}
                                    disabled={loading}
                                />
                            </div>
                        </form>
                    </div>
                </div>
            </main>
        </>
    );
}