export default function Button({ buttonName, disabled = false }) {
    return (
        <button
            type="submit"
            disabled={disabled}
            className="w-full cursor-pointer bg-[#1A1A1A] px-8 py-4 text-xs font-semibold uppercase tracking-[3px] text-[#FBF8F2] transition-colors duration-300 hover:bg-[#B5651D] focus:outline-none focus:ring-2 focus:ring-[#E0A96D] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
            {buttonName}
        </button>
    );
}