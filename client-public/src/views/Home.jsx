import { useEffect, useState } from "react";
import Card from "../components/Card";
import Navbar from "../components/Navbar";
import axios from "axios";
import baseUrl from "../constants/baseUrl";

export default function Home() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");
    const [sort, setSort] = useState("DESC");
    const [page, setPage] = useState(1);
    const [meta, setMeta] = useState({});
    const [error, setError] = useState("");

    async function fetchCategories() {
        try {
            const { data } = await axios.get(
                `${baseUrl}/apis/pub/products/categories`
            );

            setCategories(data.data);
        } catch (error) {
            console.log(error.response);
        }
    }

    async function fetchProducts() {
        try {
            setLoading(true);
            setError("");

            const { data } = await axios.get(
                `${baseUrl}/apis/pub/products/products`,
                {
                    params: {
                        limit: 8,
                        q: search || undefined,
                        i: selectedCategory || undefined,
                        page,
                        sort
                    }
                }
            );

            setProducts(data.data);
            setMeta(data.meta);

        } catch (error) {
            console.log(error.response);

            setError(
                error.response?.data?.message ||
                "Failed to load products. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchCategories();
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [search, selectedCategory, sort, page]);

    function handleScroll(target) {
        document.getElementById(target)?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    function handleSearch(e) {
        setSearch(e.target.value);
        setPage(1);
    }

    function handleCategory(e) {
        setSelectedCategory(e.target.value);
        setPage(1);
    }

    function handleCategoryCard(categoryName) {
        setSelectedCategory(categoryName);
        setPage(1);
        handleScroll("SHOP");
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

    const totalPages = meta.totalPages || 0;

    return (
        <>
            <Navbar isTransparent />

            <div
                id="PAGE-HOME"
                className="min-h-screen bg-[#FBF8F2] text-[#1A1A1A]"
            >
                <main>
                    <section
                        id="HERO"
                        className="relative flex min-h-screen items-center overflow-hidden"
                    >
                        <img
                            src="/hero.jpg"
                            alt="Dalovca leather patch on green canvas workwear"
                            className="absolute inset-0 h-full w-full object-cover object-[75%_center]"
                        />

                        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent" />
                        <div className="relative w-full px-[5vw] pt-24 pb-16 md:pt-28">
                            <p className="text-xs font-semibold uppercase tracking-[5px] text-[#E0A96D] sm:text-sm">
                                Fall / Winter Collection
                            </p>

                            <h1 className="mt-5 font-[Oswald] text-5xl font-bold uppercase leading-[0.95] text-white sm:text-7xl lg:text-[96px]">
                                Built to work.
                                <span className="block text-[#E0A96D]">
                                    Made to last.
                                </span>
                            </h1>

                            <p className="mt-6 max-w-xl text-base leading-8 text-white/85 sm:text-lg">
                                Workwear from heavyweight canvas, denim, and thick cotton.
                                Made for long days, rough jobs, and everything in between.
                            </p>

                            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                                <button
                                    type="button"
                                    onClick={() => handleScroll("SHOP")}
                                    className="cursor-pointer bg-[#B5651D] px-10 py-4 text-sm font-semibold uppercase tracking-[3px] text-white hover:bg-[#95501A] transition-colors duration-300"
                                >
                                    View Collection
                                </button>

                                <button
                                    type="button"
                                    onClick={() => handleScroll("CATEGORIES")}
                                    className="cursor-pointer border border-white px-10 py-4 text-sm font-semibold uppercase tracking-[3px] text-white hover:bg-white hover:text-[#1A1A1A] transition-colors duration-300"
                                >
                                    Browse Categories
                                </button>
                            </div>
                        </div>
                    </section>

                    <section
                        id="CATEGORIES"
                        className="flex min-h-[calc(100vh-4rem)] flex-col px-5 pt-6 pb-10 sm:px-9 scroll-mt-16 md:min-h-[calc(100vh-5rem)] md:scroll-mt-20"
                    >
                        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                            <div>
                                <p className="text-[10px] font-semibold uppercase tracking-[4px] text-[#B5651D]">
                                    FIND YOUR GEAR
                                </p>

                                <h2 className="mt-1 font-[Oswald] text-3xl font-bold uppercase sm:text-4xl">
                                    Browse By Category
                                </h2>
                            </div>

                            <p className="max-w-sm text-xs leading-6 text-[#6B655C] sm:text-right">
                                Pick a category and we will take you straight to the products.
                            </p>
                        </div>

                        <div className="grid flex-1 auto-rows-fr grid-cols-2 border-l border-t border-[#E5DED2] sm:grid-cols-3 lg:grid-cols-4">
                            {categories.map((category, idx) => (
                                <button
                                    key={category.id}
                                    type="button"
                                    onClick={() => handleCategoryCard(category.name)}
                                    className="group flex min-h-36 cursor-pointer flex-col justify-between border-b border-r border-[#E5DED2] bg-[#FBF8F2] p-6 text-left hover:bg-[#1A1A1A] transition-colors duration-300"
                                >
                                    <span className="font-[Oswald] text-sm text-[#6B655C] group-hover:text-[#E0A96D] transition-colors duration-300">
                                        {String(idx + 1).padStart(2, "0")}
                                    </span>

                                    <span className="flex items-end justify-between gap-3">
                                        <span className="font-[Oswald] text-xl uppercase leading-tight text-[#1A1A1A] group-hover:text-[#FBF8F2] transition-colors duration-300 sm:text-2xl">
                                            {category.name}
                                        </span>

                                        <span className="text-xl text-[#B5651D] group-hover:translate-x-1 group-hover:text-[#E0A96D] transition duration-300">
                                            →
                                        </span>
                                    </span>
                                </button>
                            ))}

                            <button
                                type="button"
                                onClick={() => handleCategoryCard("")}
                                className="group flex min-h-36 cursor-pointer flex-col justify-between border-b border-r border-[#1A1A1A] bg-[#1A1A1A] p-6 text-left hover:bg-[#B5651D] transition-colors duration-300"
                            >
                                <span className="font-[Oswald] text-sm text-[#E0A96D] group-hover:text-[#FBF8F2] transition-colors duration-300">
                                    {String(categories.length + 1).padStart(2, "0")}
                                </span>

                                <span className="flex items-end justify-between gap-3">
                                    <span className="font-[Oswald] text-xl uppercase leading-tight text-[#FBF8F2] sm:text-2xl">
                                        All Products
                                    </span>

                                    <span className="text-xl text-[#E0A96D] group-hover:translate-x-1 group-hover:text-[#FBF8F2] transition duration-300">
                                        →
                                    </span>
                                </span>
                            </button>
                        </div>
                    </section>

                    <section
                        id="SHOP"
                        className="border-t border-[#E5DED2] bg-white scroll-mt-16 md:scroll-mt-20"
                    >
                        <div className="px-5 pt-6 pb-20 sm:px-9">
                            <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                                <div>
                                    <p className="text-[10px] font-semibold uppercase tracking-[4px] text-[#B5651D]">
                                        THE COLLECTION
                                    </p>

                                    <h2 className="mt-1 font-[Oswald] text-3xl font-bold uppercase sm:text-4xl">
                                        {selectedCategory || "All Products"}
                                    </h2>
                                </div>

                                <p className="text-xs text-[#6B655C]">
                                    {meta.total || 0} products found
                                </p>
                            </div>

                            <div className="mb-8 grid grid-cols-1 gap-3 border-y border-[#E5DED2] py-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-center">
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    aria-label="Search products"
                                    value={search}
                                    onChange={handleSearch}
                                    className="h-10 w-full min-w-0 border border-[#E5DED2] bg-[#FBF8F2] px-4 text-sm outline-none focus:border-[#1A1A1A] sm:col-span-2 lg:col-span-5"
                                />

                                <select
                                    value={selectedCategory}
                                    onChange={handleCategory}
                                    aria-label="Filter by category"
                                    className="h-10 w-full cursor-pointer border border-[#E5DED2] bg-[#FBF8F2] px-3 text-xs uppercase tracking-[1px] outline-none focus:border-[#1A1A1A] lg:col-span-3"
                                >
                                    <option value="">
                                        All Categories
                                    </option>

                                    {categories.map((category) => (
                                        <option
                                            key={category.id}
                                            value={category.name}
                                        >
                                            {category.name}
                                        </option>
                                    ))}
                                </select>

                                <select
                                    value={sort}
                                    onChange={handleSort}
                                    aria-label="Sort products"
                                    className="h-10 w-full cursor-pointer border border-[#E5DED2] bg-[#FBF8F2] px-3 text-xs uppercase tracking-[1px] outline-none focus:border-[#1A1A1A] lg:col-span-2"
                                >
                                    <option value="DESC">
                                        Newest First
                                    </option>

                                    <option value="ASC">
                                        Oldest First
                                    </option>
                                </select>

                                <button
                                    type="button"
                                    onClick={handleResetFilters}
                                    className="h-10 cursor-pointer text-xs font-semibold uppercase tracking-[2px] text-[#B5651D] underline underline-offset-4 hover:text-[#95501A] sm:col-span-2 lg:col-span-2 lg:text-right"
                                >
                                    Reset Filters
                                </button>
                            </div>

                            {loading ? (
                                <div className="text-center py-20">
                                    <p className="text-sm text-[#6B655C]">
                                        Preparing your gear...
                                    </p>
                                </div>

                            ) : error ? (
                                <div className="border border-[#E5DED2] bg-[#FBF8F2] px-6 py-20 text-center">
                                    <h3 className="font-[Oswald] text-3xl uppercase">
                                        Something Went Wrong
                                    </h3>

                                    <p className="mt-3 text-sm text-red-600">
                                        {error}
                                    </p>

                                    <button
                                        type="button"
                                        onClick={fetchProducts}
                                        className="mt-6 cursor-pointer bg-[#1A1A1A] px-8 py-4 text-xs font-semibold uppercase tracking-[3px] text-[#FBF8F2] hover:bg-[#B5651D]"
                                    >
                                        Try Again
                                    </button>

                                </div>

                            ) : products.length > 0 ? (
                                <div className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
                                    {products.map((product) => (
                                        <Card
                                            product={product}
                                            key={product.id}
                                        />
                                    ))}

                                </div>

                            ) : (
                                <div className="border border-[#E5DED2] bg-[#FBF8F2] px-6 py-20 text-center">
                                    <h3 className="font-[Oswald] text-3xl uppercase">
                                        No Products Found
                                    </h3>

                                    <p className="mt-3 text-sm text-[#6B655C]">
                                        Try searching with another keyword.
                                    </p>

                                </div>

                            )}

                            {totalPages > 1 && (
                                <div className="mt-16 flex flex-wrap justify-center items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setPage(page - 1)}
                                        disabled={page === 1 || loading}
                                        className="h-12 cursor-pointer border border-[#E5DED2] px-5 text-sm font-semibold hover:border-[#1A1A1A] disabled:opacity-30"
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
                                            disabled={loading}
                                            className={`h-12 w-12 cursor-pointer text-sm font-semibold ${page === number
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
                                        disabled={page === totalPages || loading}
                                        className="h-12 cursor-pointer border border-[#E5DED2] px-5 text-sm font-semibold hover:border-[#1A1A1A] disabled:opacity-30"
                                    >
                                        →
                                    </button>

                                </div>
                            )}

                        </div>
                    </section>
                </main>

                <div
                    id="ABOUT"
                    className="flex min-h-[calc(100vh-4rem)] flex-col bg-[#1A1A1A] text-[#FBF8F2] scroll-mt-16 md:min-h-[calc(100vh-5rem)] md:scroll-mt-20"
                >
                    <section className="grid flex-1 grid-cols-1 lg:grid-cols-2">
                        <img
                            src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=1400&q=80"
                            alt="Clothing rack with heavyweight shirts"
                            className="h-80 w-full object-cover lg:h-full"
                        />

                        <div className="flex flex-col justify-center px-5 py-16 sm:px-12 lg:px-20">
                            <p className="text-xs font-semibold uppercase tracking-[4px] text-[#E0A96D]">
                                ABOUT DALOVCA
                            </p>

                            <h2 className="mt-5 font-[Oswald] text-4xl font-bold uppercase leading-tight sm:text-6xl">
                                Gear for people
                                <span className="block text-[#E0A96D]">
                                    who get it done.
                                </span>
                            </h2>

                            <p className="mt-8 max-w-lg text-base leading-8 text-[#FBF8F2]/70">
                                Dalovca started with one simple idea: clothes should keep up with the
                                people who wear them. Every piece is cut from tough fabric, reinforced
                                where it matters, and designed to look better the more you use it.
                            </p>
                        </div>
                    </section>

                    <footer className="border-t border-[#FBF8F2]/10 px-5 py-8 sm:px-9">
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <img
                                src="/logo-lengkung-halus.svg"
                                alt="Dalovca"
                                className="h-7 w-auto brightness-0 invert self-start"
                            />

                            <p className="text-[11px] uppercase tracking-[2px] text-[#FBF8F2]/40">
                                © {new Date().getFullYear()} Dalovca. Built to work. Made to last.
                            </p>
                        </div>
                    </footer>
                </div>

            </div>
        </>
    );
}