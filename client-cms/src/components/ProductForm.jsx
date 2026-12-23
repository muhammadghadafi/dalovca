import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import axios from "axios";
import Toastify from "toastify-js";
import Button from "./Button";
import baseUrl from "../constants/baseUrl";

export default function ProductForm() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        name: "",
        description: "",
        price: "",
        stock: "",
        imgUrl: "",
        categoryId: ""
    });

    const token = localStorage.getItem("token");

    function handleForm(value, fieldName) {
        setForm((oldValue) => {
            return {
                ...oldValue,
                [fieldName]: value
            };
        });
    }

    async function fetchData() {
        try {
            const { data } = await axios.get(
                `${baseUrl}/apis/products/categories`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setCategories(data.data);

            if (id) {
                const { data } = await axios.get(
                    `${baseUrl}/apis/products/products/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const product = data.data;

                setForm({
                    name: product.name || "",
                    description: product.description || "",
                    price: product.price ?? "",
                    stock: product.stock ?? "",
                    imgUrl: product.imgUrl || "",
                    categoryId: String(
                        product.categoryId || product.category?.id || ""
                    )
                });
            }
        } catch (error) {
            Toastify({
                text:
                    error.response?.data?.message ||
                    "Failed to load product data.",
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
        fetchData();
    }, [id]);

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            setLoading(true);

            const productData = {
                name: form.name,
                description: form.description,
                price: Number(form.price),
                stock: Number(form.stock),
                imgUrl: form.imgUrl,
                categoryId: Number(form.categoryId)
            };

            if (id) {
                await axios.put(
                    `${baseUrl}/apis/products/products/${id}`,
                    productData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );
            } else {
                await axios.post(
                    `${baseUrl}/apis/products/products`,
                    productData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );
            }

            Toastify({
                text: id
                    ? "Product updated successfully!"
                    : "Product created successfully!",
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

            if (!id) {
                setForm({
                    name: "",
                    description: "",
                    price: "",
                    stock: "",
                    imgUrl: "",
                    categoryId: ""
                });
            } else {
                navigate("/dashboard");
            }

        } catch (error) {
            Toastify({
                text:
                    error.response?.data?.message ||
                    error.response?.data?.data?.message ||
                    "Something went wrong. Please try again.",
                duration: 4000,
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
            <form onSubmit={handleSubmit}>
                <div className="mb-6">
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[2px] text-[#1A1A1A]">
                        Product Name
                    </label>

                    <input
                        type="text"
                        value={form.name}
                        onChange={(e) => handleForm(e.target.value, "name")}
                        placeholder="Enter product name"
                        className="h-14 w-full border border-[#E5DED2] bg-[#FBF8F2] px-5 text-sm text-[#1A1A1A] outline-none transition-colors placeholder:text-[#6B655C]/60 focus:border-[#1A1A1A]"
                    />
                </div>

                <div className="mb-6">
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[2px] text-[#1A1A1A]">
                        Category
                    </label>

                    <select
                        value={form.categoryId}
                        onChange={(e) => handleForm(e.target.value, "categoryId")}
                        className="h-14 w-full cursor-pointer border border-[#E5DED2] bg-[#FBF8F2] px-5 text-sm text-[#1A1A1A] outline-none transition-colors focus:border-[#1A1A1A]"
                    >
                        <option value="">Select a category</option>

                        {categories.map((category) => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="mb-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                        <label className="mb-2 block text-xs font-semibold uppercase tracking-[2px] text-[#1A1A1A]">
                            Price (Rp)
                        </label>

                        <input
                            type="number"
                            min="0"
                            value={form.price}
                            onChange={(e) => handleForm(e.target.value, "price")}
                            placeholder="Enter price"
                            className="h-14 w-full border border-[#E5DED2] bg-[#FBF8F2] px-5 text-sm text-[#1A1A1A] outline-none transition-colors placeholder:text-[#6B655C]/60 focus:border-[#1A1A1A]"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-xs font-semibold uppercase tracking-[2px] text-[#1A1A1A]">
                            Stock
                        </label>

                        <input
                            type="number"
                            min="0"
                            value={form.stock}
                            onChange={(e) => handleForm(e.target.value, "stock")}
                            placeholder="Enter stock"
                            className="h-14 w-full border border-[#E5DED2] bg-[#FBF8F2] px-5 text-sm text-[#1A1A1A] outline-none transition-colors placeholder:text-[#6B655C]/60 focus:border-[#1A1A1A]"
                        />
                    </div>
                </div>

                <div className="mb-6">
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[2px] text-[#1A1A1A]">
                        Image URL
                    </label>

                    <input
                        type="text"
                        value={form.imgUrl}
                        onChange={(e) => handleForm(e.target.value, "imgUrl")}
                        placeholder="Enter image URL"
                        className="h-14 w-full border border-[#E5DED2] bg-[#FBF8F2] px-5 text-sm text-[#1A1A1A] outline-none transition-colors placeholder:text-[#6B655C]/60 focus:border-[#1A1A1A]"
                    />
                </div>

                <div className="mb-6">
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[2px] text-[#1A1A1A]">
                        Description
                    </label>

                    <textarea
                        rows="6"
                        value={form.description}
                        onChange={(e) => handleForm(e.target.value, "description")}
                        placeholder="Write the product description here..."
                        className="w-full resize-y border border-[#E5DED2] bg-[#FBF8F2] px-5 py-4 text-sm leading-7 text-[#1A1A1A] outline-none transition-colors placeholder:text-[#6B655C]/60 focus:border-[#1A1A1A]"
                    />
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
                                loading
                                    ? "Saving..."
                                    : id
                                        ? "Update Product"
                                        : "Create Product"
                            }
                            disabled={loading}
                        />
                    </div>
                </div>

            </form>
        </>
    );
}