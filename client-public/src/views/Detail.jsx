import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import baseUrl from "../constants/baseUrl";
import Loading from "../components/Loading";
import Navbar from "../components/Navbar";

export default function Detail() {
    const { id } = useParams();
    const [product, setProduct] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function fetchProduct() {
        try {
            setLoading(true);
            setError("");

            const { data } = await axios.get(
                `${baseUrl}/apis/pub/products/products/${id}`
            );

            setProduct(data.data);
        } catch (error) {
            console.log(error.response);

            setError(
                error.response?.data?.message ||
                "Failed to load product."
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        window.scrollTo({ top: 0 });
        fetchProduct();
    }, [id]);

    return (
        <>
            {loading ? (
                <Loading />
            ) : (
                <>
                    <Navbar />

                    <div className="min-h-screen bg-[#FBF8F2] px-5 pt-22 pb-16 sm:px-9 md:pt-26">
                        <Link
                            to="/"
                            className="inline-block mb-6 cursor-pointer text-xs font-semibold uppercase tracking-[2px] text-[#B5651D] hover:text-[#95501A]"
                        >
                            ← Back to Home
                        </Link>

                        {error ? (
                            <div className="border border-[#E5DED2] bg-white px-6 py-20 text-center">
                                <h1 className="font-[Oswald] text-4xl font-bold uppercase">
                                    Product Not Available
                                </h1>

                                <p className="mt-3 text-sm text-red-600">
                                    {error}
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
                                <div className="relative aspect-square overflow-hidden bg-[#F3EEE5] lg:aspect-auto lg:h-[calc(100vh-10rem)]">
                                    <span className="absolute inset-0 flex items-center justify-center font-[Oswald] text-lg uppercase tracking-[3px] text-[#6B655C]/60">
                                        No Image
                                    </span>

                                    {product.imgUrl && (
                                        <img
                                            src={product.imgUrl}
                                            alt={product.name}
                                            onError={(e) => (e.currentTarget.style.display = "none")}
                                            className="relative h-full w-full object-cover"
                                        />
                                    )}
                                </div>

                                <div className="lg:py-4">
                                    <p className="text-xs font-semibold uppercase tracking-[4px] text-[#B5651D]">
                                        {product.category?.name || "-"}
                                    </p>

                                    <h1 className="mt-3 font-[Oswald] text-4xl font-bold uppercase leading-tight sm:text-5xl">
                                        {product.name}
                                    </h1>

                                    <p className="mt-5 text-2xl font-semibold">
                                        Rp {Number(product.price || 0).toLocaleString("id-ID")}
                                    </p>

                                    <p className="mt-3 text-sm font-medium uppercase tracking-[1.5px] text-[#6B655C]">
                                        Stock: {product.stock > 0 ? `${product.stock} items` : "Sold out"}
                                    </p>

                                    <div className="my-6 h-px bg-[#E5DED2]" />

                                    <h2 className="font-[Oswald] text-xl uppercase tracking-wide">
                                        Description
                                    </h2>

                                    <p className="mt-3 whitespace-pre-line text-base leading-8 text-[#6B655C]">
                                        {product.description}
                                    </p>

                                    <p className="mt-8 text-xs uppercase tracking-[2px] text-[#6B655C]">
                                        Listed by {product.author?.username || "Dalovca"}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </>
            )}
        </>
    );
}