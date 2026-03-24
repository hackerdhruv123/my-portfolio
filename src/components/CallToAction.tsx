"use client";

interface CallToActionProps {
  profileAlt?: string;
  linkText?: string;
  linkUrl?: string;
  preText?: string;
}

export default function CallToAction({
  linkText = "Reach Out to Me",
  linkUrl = "mailto:dhruvkumar4680@gmail.com",
  preText = "Interested in working together?",
}: CallToActionProps) {
  return (
    <div className="mt-4 sm:mt-6 pb-6 sm:pb-8 sm:flex sm:justify-between sm:items-center w-full flex-col">
      <p className="opacity-50 font-(family-name:--font-instrument-serif) text-base sm:text-xl mb-3 sm:mb-3">
        {preText}
      </p>

      <div className="gradient bg-linear-to-b from-[#252525] to-[#3B3B3B] rounded-lg p-px relative overflow-hidden w-full sm:w-auto mt-3 sm:mt-0">
        <a
          href={linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="h-full bg-[#1C1C1C] rounded-lg text-white text-sm sm:text-md px-4 sm:px-6 py-2.5 sm:py-2 w-full flex items-center justify-center transition-all group relative overflow-hidden touch-manipulation active:opacity-75"
          style={
            {
              WebkitTapHighlightColor: "transparent",
              WebkitTouchCallout: "none",
              WebkitUserSelect: "none",
              userSelect: "none",
            } as React.CSSProperties
          }
        >
          <div
            className="absolute inset-0 opacity-30 group-hover:opacity-50 transition-opacity duration-500"
            style={{
              background:
                "linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.3) 50%, transparent 70%)",
              backgroundSize: "200% 100%",
              animation: "shimmer 3s ease-in-out infinite",
            }}
          />

          <div className="flex items-center relative z-20">
            <span className="whitespace-nowrap relative block text-sm sm:text-base">
              {linkText}
            </span>
          </div>
        </a>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: 200% 0%;
          }
          100% {
            background-position: -200% 0%;
          }
        }
      `}</style>
    </div>
  );
}
