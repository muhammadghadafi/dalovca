import { Link } from "react-router";

export default function Card({ product }) {
    return (
        <>
            <Link
                to={`/products/${product.id}`}
                className="group block h-full cursor-pointer"
            >
                <article className="h-full">
                    <div className="relative aspect-square overflow-hidden bg-[#F3EEE5]">
                        <span className="absolute inset-0 flex items-center justify-center font-[Oswald] text-sm uppercase tracking-[3px] text-[#6B655C]/60">
                            No Image
                        </span>

                        <img
                            src={product.imgUrl}
                            alt={product.name}
                            loading="lazy"
                            onError={(e) => (e.currentTarget.style.display = "none")}
                            className="relative h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />

                        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-[#1A1A1A]/90 py-3 text-center text-xs font-semibold uppercase tracking-[3px] text-[#FBF8F2] group-hover:translate-y-0 transition-transform duration-300">
                            View Detail
                        </div>
                    </div>

                    <div className="pt-3">
                        <p className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#B5651D]">
                            {product.category?.name || "-"}
                        </p>

                        <h3 className="mt-1 line-clamp-1 font-[Oswald] text-lg uppercase tracking-wide text-[#1A1A1A] group-hover:underline group-hover:underline-offset-4">
                            {product.name}
                        </h3>

                        <p className="mt-1 text-sm font-semibold text-[#1A1A1A]">
                            Rp {Number(product.price || 0).toLocaleString("id-ID")}
                        </p>
                    </div>
                </article>
            </Link>
        </>
    );
}