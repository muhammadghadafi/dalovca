import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import baseUrl from "../constants/baseUrl";
import Toastify from "toastify-js";
import Loading from "../components/Loading";

export default function Dashboard() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const isAdmin = user?.role === "Admin";

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");
    const [sort, setSort] = useState("DESC");
    const [page, setPage] = useState(1);

    async function fetchProducts() {
        try {
            setLoading(true);
            setError("");

            const token = localStorage.getItem("token");

            const { data } = await axios.get(
                `${baseUrl}/apis/products/products`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setProducts(data.data);
        } catch (error) {
            if (error.response?.status === 401) {
                localStorage.clear();
                navigate("/login");
                return;
            }

            setError(
                error.response?.data?.message ||
                "Failed to load products."
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchProducts();
    }, []);

    async function handleDelete(id) {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem("token");

            await axios.delete(
                `${baseUrl}/apis/products/products/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setProducts((previousProducts) =>
                previousProducts.filter((product) => product.id !== id)
            );

            if (shownProducts.length === 1 && page > 1) {
                setPage(page - 1);
            }

            Toastify({
                text: "Product deleted successfully.",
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
                },
            }).showToast();

        } catch (error) {
            Toastify({
                text: error.response?.data?.message || "Failed to delete product.",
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
                },
            }).showToast();
        }
    }

    function handleSearch(e) {
        setSearch(e.target.value);
        setPage(1);
    }

    function handleCategory(e) {
        setSelectedCategory(e.target.value);
        setPage(1);
    }

    function handleSort(e) {
        setSort(e.target.value);
        setPage(1);
    }

    function handleResetFilters() {
        setSearch("");
        setSelectedCategory("");
        setSort("DESC");
        setPage(1);
    }

    const limit = 10;

    const categoryNames = [
        ...new Set(products.map((product) => product.category?.name).filter(Boolean))
    ];

    const filteredProducts = products
        .filter((product) =>
            product.name.toLowerCase().includes(search.toLowerCase())
        )
        .filter((product) =>
            !selectedCategory || product.category?.name === selectedCategory
        )
        .sort((a, b) => (sort === "ASC" ? a.id - b.id : b.id - a.id));

    const totalPages = Math.ceil(filteredProducts.length / limit);

    const shownProducts = filteredProducts.slice(
        (page - 1) * limit,
        page * limit
    );

    if (loading) {
        return <Loading />;
    }

    return (
        <>
            <main className="min-h-screen bg-[#FBF8F2] px-5 pt-6 pb-10 sm:px-9 lg:pt-8 lg:pb-14">
                <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[4px] text-[#B5651D]">
                            Product Management
                        </p>

                        <h1 className="mt-3 font-[Oswald] text-4xl font-bold uppercase text-[#1A1A1A] sm:text-5xl">
                            Dashboard
                        </h1>

                        <p className="mt-3 text-sm text-[#6B655C]">
                            Manage every item in the Dalovca collection.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        {isAdmin && (
                            <button
                                onClick={() => navigate("/add-staff")}
                                className="cursor-pointer border border-[#1A1A1A] px-6 py-4 text-xs font-semibold uppercase tracking-[3px] text-[#1A1A1A] transition-colors hover:bg-[#1A1A1A] hover:text-[#FBF8F2]"
                            >
                                + Add Staff
                            </button>
                        )}

                        <button
                            onClick={() => navigate("/products/add")}
                            className="cursor-pointer bg-[#B5651D] px-6 py-4 text-xs font-semibold uppercase tracking-[3px] text-white transition-colors hover:bg-[#95501A]"
                        >
                            + Add Product
                        </button>
                    </div>
                </div>

                <div className="mb-8 bg-[#1A1A1A] p-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#FBF8F2]/60">
                        Total Products
                    </p>

                    <h2 className="mt-3 font-[Oswald] text-4xl text-[#E0A96D]">
                        {products.length}
                    </h2>
                </div>

                <section className="border border-[#E5DED2] bg-white">
                    <div className="border-b border-[#E5DED2] px-6 py-5">
                        <h2 className="font-[Oswald] text-xl uppercase text-[#1A1A1A]">
                            All Products
                        </h2>

                        <p className="mt-1 text-sm text-[#6B655C]">
                            Manage your store products.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3 border-b border-[#E5DED2] px-6 py-5 lg:grid-cols-12">
                        <div className="lg:col-span-6">
                            <input
                                type="text"
                                placeholder="Search by product name..."
                                aria-label="Search products"
                                value={search}
                                onChange={handleSearch}
                                className="h-12 w-full min-w-0 border border-[#E5DED2] bg-[#FBF8F2] px-4 text-sm outline-none focus:border-[#1A1A1A]"
                            />
                        </div>

                        <select
                            value={selectedCategory}
                            onChange={handleCategory}
                            aria-label="Filter by category"
                            className="h-12 w-full cursor-pointer border border-[#E5DED2] bg-[#FBF8F2] px-4 text-sm outline-none focus:border-[#1A1A1A] lg:col-span-2"
                        >
                            <option value="">All Categories</option>

                            {categoryNames.map((categoryName) => (
                                <option key={categoryName} value={categoryName}>
                                    {categoryName}
                                </option>
                            ))}
                        </select>

                        <select
                            value={sort}
                            onChange={handleSort}
                            aria-label="Sort products"
                            className="h-12 w-full cursor-pointer border border-[#E5DED2] bg-[#FBF8F2] px-4 text-sm outline-none focus:border-[#1A1A1A] lg:col-span-2"
                        >
                            <option value="DESC">Newest First</option>
                            <option value="ASC">Oldest First</option>
                        </select>

                        <button
                            type="button"
                            onClick={handleResetFilters}
                            className="h-12 cursor-pointer border border-[#E5DED2] text-xs font-semibold uppercase tracking-[2px] text-[#B5651D] transition-colors hover:border-[#1A1A1A] lg:col-span-2"
                        >
                            Reset
                        </button>
                    </div>

                    {error ? (
                        <div className="m-6 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                            {error}
                        </div>
                    ) : shownProducts.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[900px] text-left">
                                <thead className="bg-[#F3EEE5] text-[10px] font-semibold uppercase tracking-[2px] text-[#6B655C]">
                                    <tr>
                                        <th className="px-5 py-4">No.</th>
                                        <th className="px-5 py-4">Name</th>
                                        <th className="px-5 py-4">Image</th>
                                        <th className="px-5 py-4">Category</th>
                                        <th className="px-5 py-4">Price</th>
                                        <th className="px-5 py-4">Stock</th>
                                        <th className="px-5 py-4">Author</th>
                                        <th className="px-5 py-4">Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {shownProducts.map((product, idx) => {
                                        const isOwner =
                                            String(product.author?.id) === String(user?.id);

                                        const canManage =
                                            isAdmin || isOwner;

                                        return (
                                            <tr
                                                key={product.id}
                                                className="border-t border-[#E5DED2] transition-colors hover:bg-[#FBF8F2]"
                                            >
                                                <td className="whitespace-nowrap px-5 py-4 text-sm text-[#6B655C]">
                                                    {(page - 1) * limit + idx + 1}
                                                </td>

                                                <td className="min-w-48 px-5 py-4 font-[Oswald] text-base uppercase text-[#1A1A1A]">
                                                    {product.name}
                                                </td>

                                                <td className="px-5 py-4">
                                                    {product.imgUrl ? (
                                                        <img
                                                            src={product.imgUrl}
                                                            alt={product.name}
                                                            loading="lazy"
                                                            className="h-16 w-14 bg-[#F3EEE5] object-cover"
                                                        />
                                                    ) : (
                                                        <span className="text-sm text-[#6B655C]">
                                                            No Image
                                                        </span>
                                                    )}
                                                </td>

                                                <td className="whitespace-nowrap px-5 py-4 text-sm text-[#1A1A1A]">
                                                    {product.category?.name || "-"}
                                                </td>

                                                <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-[#1A1A1A]">
                                                    Rp {Number(product.price || 0).toLocaleString("id-ID")}
                                                </td>

                                                <td className="whitespace-nowrap px-5 py-4 text-sm text-[#1A1A1A]">
                                                    {product.stock}
                                                </td>

                                                <td className="whitespace-nowrap px-5 py-4 text-sm text-[#6B655C]">
                                                    {product.author?.username || "-"}
                                                </td>

                                                <td className="whitespace-nowrap px-5 py-4 text-xs font-semibold uppercase tracking-[1.5px]">
                                                    {canManage && (
                                                        <>
                                                            <button
                                                                onClick={() => navigate(`/products/edit/${product.id}`)}
                                                                className="mr-4 cursor-pointer text-[#1A1A1A] transition-colors hover:text-[#B5651D]"
                                                            >
                                                                Edit
                                                            </button>

                                                            <button
                                                                onClick={() => navigate(`/products/upload/${product.id}`)}
                                                                className="mr-4 cursor-pointer text-[#B5651D] transition-colors hover:text-[#95501A]"
                                                            >
                                                                Upload
                                                            </button>

                                                            <button
                                                                onClick={() => handleDelete(product.id)}
                                                                className="cursor-pointer text-red-600 transition-colors hover:text-red-800"
                                                            >
                                                                Delete
                                                            </button>
                                                        </>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="px-6 py-16 text-center">
                            <p className="font-[Oswald] text-2xl uppercase text-[#1A1A1A]">
                                {products.length > 0 ? "No Products Found" : "No Products Yet"}
                            </p>

                            <p className="mt-2 text-sm text-[#6B655C]">
                                {products.length > 0
                                    ? "Try another keyword or category."
                                    : "Start by adding your first product."}
                            </p>
                        </div>
                    )}

                    {totalPages > 1 && (
                        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E5DED2] px-6 py-5">
                            <p className="text-xs uppercase tracking-[2px] text-[#6B655C]">
                                Page {page} of {totalPages} · {filteredProducts.length} products
                            </p>

                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => setPage(page - 1)}
                                    disabled={page === 1}
                                    className="h-10 cursor-pointer border border-[#E5DED2] px-4 text-sm font-semibold hover:border-[#1A1A1A] disabled:cursor-not-allowed disabled:opacity-30"
                                >
                                    ←
                                </button>

                                {Array.from(
                                    { length: totalPages },
                                    (_, idx) => idx + 1
                                ).map((number) => (
                                    <button
                                        type="button"
                                        key={number}
                                        onClick={() => setPage(number)}
                                        className={`h-10 w-10 cursor-pointer text-sm font-semibold ${page === number
                                            ? "bg-[#1A1A1A] text-[#FBF8F2]"
                                            : "border border-[#E5DED2] hover:border-[#1A1A1A]"
                                            }`}
                                    >
                                        {number}
                                    </button>
                                ))}

                                <button
                                    type="button"
                                    onClick={() => setPage(page + 1)}
                                    disabled={page === totalPages}
                                    className="h-10 cursor-pointer border border-[#E5DED2] px-4 text-sm font-semibold hover:border-[#1A1A1A] disabled:cursor-not-allowed disabled:opacity-30"
                                >
                                    →
                                </button>
                            </div>
                        </div>
                    )}
                </section>
            </main>
        </>
    );
}