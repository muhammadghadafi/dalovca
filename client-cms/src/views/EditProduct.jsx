import ProductForm from "../components/ProductForm";

export default function EditProduct() {
    return (
        <>
            <main className="min-h-screen bg-[#FBF8F2] px-5 pt-6 pb-10 sm:px-9 lg:pt-8 lg:pb-14">
                <div className="mx-auto max-w-4xl">
                    <div className="mb-10">
                        <p className="text-xs font-semibold uppercase tracking-[4px] text-[#B5651D]">
                            Product Management
                        </p>

                        <h1 className="mt-3 font-[Oswald] text-4xl font-bold uppercase text-[#1A1A1A] sm:text-5xl">
                            Edit Product
                        </h1>

                        <p className="mt-3 text-sm text-[#6B655C]">
                            Update the product details and save your changes.
                        </p>
                    </div>

                    <div className="border border-[#E5DED2] bg-white p-6 sm:p-10">
                        <ProductForm />
                    </div>

                </div>
            </main>
        </>
    );
}