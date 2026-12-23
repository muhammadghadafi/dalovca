import { useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import Toastify from "toastify-js";
import Button from "../components/Button";
import baseUrl from "../constants/baseUrl";

export default function AddStaff() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [address, setAddress] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            setLoading(true);

            const token = localStorage.getItem("token");

            await axios.post(
                `${baseUrl}/apis/auth/add-user`,
                {
                    username,
                    email,
                    password,
                    role: "Staff",
                    phoneNumber,
                    address
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            Toastify({
                text: "Staff account created successfully.",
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

            navigate("/dashboard");

        } catch (error) {
            Toastify({
                text:
                    error.response?.data?.message ||
                    error.response?.data?.data?.message ||
                    "Failed to create staff account.",
                duration: 3500,
                close: true,
                gravity: "bottom",
                position: "right",
                stopOnFocus: true,
                style: {
                    background: "#1A1A1A",
                    color: "#FBF8F2",
                    borderLeft: "4px solid #D9534F",
                    borderRadius: "0px",
                    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.25)",
                    padding: "14px 18px",
                    fontSize: "13px",
                    fontWeight: "500"
                }
            }).showToast();

        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <main className="min-h-screen bg-[#FBF8F2] px-5 pt-6 pb-10 sm:px-9 lg:pt-8 lg:pb-14">
                <div className="mx-auto max-w-3xl">
                    <div className="mb-10">
                        <p className="text-xs font-semibold uppercase tracking-[4px] text-[#B5651D]">
                            Team Management
                        </p>

                        <h1 className="mt-3 font-[Oswald] text-4xl font-bold uppercase text-[#1A1A1A] sm:text-5xl">
                            Add New Staff
                        </h1>

                        <p className="mt-3 text-sm text-[#6B655C]">
                            Create an account for a new Dalovca staff member.
                        </p>
                    </div>

                    <div className="border border-[#E5DED2] bg-white p-6 sm:p-10">
                        <form onSubmit={handleSubmit}>
                            <div className="mb-5">
                                <label className="mb-2 block text-xs font-semibold uppercase tracking-[2px] text-[#1A1A1A]">
                                    Username
                                </label>

                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="Enter username"
                                    className="h-14 w-full border border-[#E5DED2] bg-[#FBF8F2] px-5 text-sm text-[#1A1A1A] outline-none transition-colors focus:border-[#1A1A1A]"
                                />
                            </div>

                            <div className="mb-5">
                                <label className="mb-2 block text-xs font-semibold uppercase tracking-[2px] text-[#1A1A1A]">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="staff@email.com"
                                    className="h-14 w-full border border-[#E5DED2] bg-[#FBF8F2] px-5 text-sm text-[#1A1A1A] outline-none transition-colors focus:border-[#1A1A1A]"
                                />
                            </div>

                            <div className="mb-5">
                                <label className="mb-2 block text-xs font-semibold uppercase tracking-[2px] text-[#1A1A1A]">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter password"
                                    className="h-14 w-full border border-[#E5DED2] bg-[#FBF8F2] px-5 text-sm text-[#1A1A1A] outline-none transition-colors focus:border-[#1A1A1A]"
                                />

                                <p className="mt-2 text-xs text-[#6B655C]">
                                    Password must contain at least 6 characters.
                                </p>
                            </div>

                            <div className="mb-5">
                                <label className="mb-2 block text-xs font-semibold uppercase tracking-[2px] text-[#1A1A1A]">
                                    Phone Number
                                </label>

                                <input
                                    type="text"
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                    placeholder="Enter phone number (optional)"
                                    className="h-14 w-full border border-[#E5DED2] bg-[#FBF8F2] px-5 text-sm text-[#1A1A1A] outline-none transition-colors focus:border-[#1A1A1A]"
                                />
                            </div>

                            <div className="mb-6">
                                <label className="mb-2 block text-xs font-semibold uppercase tracking-[2px] text-[#1A1A1A]">
                                    Address
                                </label>

                                <textarea
                                    rows="3"
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                    placeholder="Enter address (optional)"
                                    className="w-full border border-[#E5DED2] bg-[#FBF8F2] px-5 py-4 text-sm text-[#1A1A1A] outline-none transition-colors focus:border-[#1A1A1A]"
                                />
                            </div>

                            <div className="mb-6 flex items-center justify-between border border-[#E5DED2] bg-[#F3EEE5] px-5 py-4">
                                <p className="text-xs font-semibold uppercase tracking-[2px] text-[#1A1A1A]">
                                    Account Role
                                </p>

                                <span className="bg-[#1A1A1A] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[2px] text-[#FBF8F2]">
                                    Staff
                                </span>
                            </div>

                            <div className="flex flex-col-reverse gap-3 border-t border-[#E5DED2] pt-6 sm:flex-row sm:justify-end">
                                <button
                                    type="button"
                                    onClick={() => navigate("/dashboard")}
                                    className="cursor-pointer border border-[#E5DED2] px-8 py-4 text-xs font-semibold uppercase tracking-[3px] text-[#6B655C] transition-colors hover:border-[#1A1A1A] hover:text-[#1A1A1A]"
                                >
                                    Cancel
                                </button>

                                <div className="sm:min-w-52">
                                    <Button
                                        buttonName={
                                            loading ? "Creating..." : "Create Staff"
                                        }
                                        disabled={loading}
                                    />
                                </div>
                            </div>

                        </form>
                    </div>
                </div>
            </main>
        </>
    );
}