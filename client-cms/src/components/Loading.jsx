export default function Loading() {
    return (
        <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#FBF8F2]">
            <div className="relative z-10 text-center">
                <img
                    src="/logo-lengkung-halus.svg"
                    alt="Dalovca"
                    className="mx-auto h-10 w-auto"
                />

                <p className="mt-3 text-[10px] uppercase tracking-[3px] text-[#6B655C]">
                    Content Management System
                </p>

                <div className="mt-10 flex items-center justify-center gap-3">
                    <span className="h-2.5 w-2.5 animate-bounce bg-[#1A1A1A]" />

                    <span className="h-2.5 w-2.5 animate-bounce bg-[#B5651D] [animation-delay:150ms]" />

                    <span className="h-2.5 w-2.5 animate-bounce bg-[#E0A96D] [animation-delay:300ms]" />
                </div>

                <p className="mt-6 text-xs font-medium tracking-[1px] text-[#6B655C]">
                    Preparing your dashboard...
                </p>

            </div>
        </div>
    );
}