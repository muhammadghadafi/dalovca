import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import baseUrl from "../constants/baseUrl";
import Loading from "../components/Loading";

export default function Categories() {
    const navigate = useNavigate();

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function fetchCategories() {
        try {
            setLoading(true);
            setError("");

            const token = localStorage.getItem("token");

            const { data } = await axios.get(
                `${baseUrl}/apis/products/categories`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setCategories(data.data);
        } catch (error) {
            if (error.response?.status === 401) {
                localStorage.clear();
                navigate("/login");
                return;
            }

            setError(
                error.response?.data?.message ||
                "Failed to load categories."
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchCategories();
    }, []);

    if (loading) {
        return <Loading />;
    }

    return (
        <>
            <main className="min-h-screen bg-[#FBF8F2] px-5 pt-6 pb-10 sm:px-9 lg:pt-8 lg:pb-14">
                <div className="mb-10">
                    <p className="text-xs font-semibold uppercase tracking-[4px] text-[#B5651D]">
                        Product Management
                    </p>

                    <h1 className="mt-3 font-[Oswald] text-4xl font-bold uppercase text-[#1A1A1A] sm:text-5xl">
                        Categories
                    </h1>

                    <p className="mt-3 text-sm text-[#6B655C]">
                        All categories available for Dalovca products.
                    </p>
                </div>

                <section className="border border-[#E5DED2] bg-white">
                    {error ? (
                        <div className="m-6 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                            {error}
                        </div>
                    ) : categories.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[560px] text-left">
                                <thead className="bg-[#F3EEE5] text-[10px] font-semibold uppercase tracking-[2px] text-[#6B655C]">
                                    <tr>
                                        <th className="w-20 px-5 py-4">No.</th>
                                        <th className="px-5 py-4">Category Name</th>
                                        <th className="px-5 py-4">Created At</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {categories.map((category, idx) => (
                                        <tr
                                            key={category.id}
                                            className="border-t border-[#E5DED2] transition-colors hover:bg-[#FBF8F2]"
                                        >
                                            <td className="px-5 py-4 font-[Oswald] text-base text-[#6B655C]">
                                                {String(idx + 1).padStart(2, "0")}
                                            </td>

                                            <td className="px-5 py-4 font-[Oswald] text-lg uppercase text-[#1A1A1A]">
                                                {category.name}
                                            </td>

                                            <td className="px-5 py-4 text-sm text-[#6B655C]">
                                                {new Date(category.createdAt).toLocaleDateString("id-ID")}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="px-6 py-16 text-center">
                            <p className="font-[Oswald] text-2xl uppercase text-[#1A1A1A]">
                                No Categories Yet
                            </p>

                            <p className="mt-2 text-sm text-[#6B655C]">
                                There are currently no categories available.
                            </p>
                        </div>
                    )}
                </section>
            </main>
        </>
    );
}