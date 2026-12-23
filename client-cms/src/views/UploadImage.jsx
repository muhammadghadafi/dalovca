import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import axios from "axios";
import Toastify from "toastify-js";
import Button from "../components/Button";
import baseUrl from "../constants/baseUrl";

export default function UploadImage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState({});
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);

    async function fetchProduct() {
        try {
            const token = localStorage.getItem("token");

            const { data } = await axios.get(
                `${baseUrl}/apis/products/products/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setProduct(data.data);
        } catch (error) {
            Toastify({
                text: error.response?.data?.message || "Failed to load product.",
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
        }
    }

    useEffect(() => {
        fetchProduct();
    }, [id]);

    async function handleUpload(e) {
        e.preventDefault();

        if (!file) {
            Toastify({
                text: "Please select an image first.",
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

            return;
        }

        try {
            setLoading(true);

            const formData = new FormData();
            formData.append("file", file);

            const token = localStorage.getItem("token");

            await axios.patch(
                `${baseUrl}/apis/products/products/${id}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            Toastify({
                text: "Image uploaded successfully.",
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
                    "Failed to upload image.",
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
                            Product Management
                        </p>

                        <h1 className="mt-3 font-[Oswald] text-4xl font-bold uppercase text-[#1A1A1A] sm:text-5xl">
                            Upload Product Image
                        </h1>

                        <p className="mt-3 text-sm text-[#6B655C]">
                            Choose a new image for this product.
                        </p>
                    </div>

                    <div className="border border-[#E5DED2] bg-white p-6 sm:p-10">
                        <form onSubmit={handleUpload}>
                            <div className="mb-8 flex items-center gap-5 border-b border-[#E5DED2] pb-8">
                                {product.imgUrl ? (
                                    <img
                                        src={product.imgUrl}
                                        alt={product.name}
                                        className="h-28 w-24 bg-[#F3EEE5] object-cover"
                                    />
                                ) : (
                                    <div className="flex h-28 w-24 items-center justify-center bg-[#F3EEE5] text-[10px] uppercase text-[#6B655C]">
                                        No Image
                                    </div>
                                )}

                                <div>
                                    <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#6B655C]">
                                        Product
                                    </p>

                                    <h2 className="mt-2 font-[Oswald] text-2xl uppercase text-[#1A1A1A]">
                                        {product.name || "-"}
                                    </h2>
                                </div>
                            </div>

                            <div className="mb-6">
                                <label className="mb-3 block text-xs font-semibold uppercase tracking-[2px] text-[#1A1A1A]">
                                    Select Image
                                </label>

                                <div className="border-2 border-dashed border-[#E5DED2] bg-[#FBF8F2] p-7 text-center transition-colors hover:border-[#B5651D]">
                                    <div className="mb-3 font-[Oswald] text-3xl text-[#B5651D]">
                                        <span>↑</span>
                                    </div>

                                    <p className="mb-2 text-sm font-medium text-[#1A1A1A]">
                                        Choose an image to upload
                                    </p>

                                    <p className="mb-4 text-xs text-[#6B655C]">
                                        Supported formats: JPEG, PNG, WebP
                                    </p>

                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        onChange={(e) => setFile(e.target.files[0])}
                                        className="block w-full cursor-pointer text-sm text-[#6B655C] file:mr-4 file:cursor-pointer file:border-0 file:bg-[#1A1A1A] file:px-4 file:py-2 file:text-xs file:font-semibold file:uppercase file:tracking-[2px] file:text-[#FBF8F2] hover:file:bg-[#B5651D]"
                                    />
                                </div>

                                {file && (
                                    <p className="mt-3 text-sm text-[#B5651D]">
                                        Selected file: {file.name}
                                    </p>
                                )}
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
                                            loading ? "Uploading..." : "Upload Image"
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