export default function PrismVisual() {
  return (
    <div className="relative w-full max-w-[900px] mx-auto h-[300px] sm:h-[400px] md:h-[450px]">
      {/* Color spectrum / refraction behind the triangle */}
      <div className="absolute inset-0 flex items-end justify-center">
        <div
          className="w-full h-[60%] animate-spectrum"
          style={{
            background:
              "conic-gradient(from 180deg at 50% 0%, #ff0000 0deg, #ff8800 40deg, #ffff00 80deg, #00ff00 120deg, #00ffff 160deg, #0088ff 200deg, #8800ff 240deg, #ff00ff 280deg, #ff0044 320deg, #ff0000 360deg)",
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 20%, black 0%, transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 70% at 50% 20%, black 0%, transparent 70%)",
            opacity: 0.4,
            filter: "blur(40px)",
          }}
        />
      </div>

      {/* Brighter color bands radiating from triangle base */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="w-[80%] h-[50%] translate-y-[20%]"
          style={{
            background:
              "linear-gradient(90deg, #ff000030, #ff880030, #ffff0030, #00ff0030, #00ffff30, #0088ff30, #8800ff30, #ff00ff30)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 30%, black 70%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 30%, black 70%, transparent 100%)",
            filter: "blur(20px)",
          }}
        />
      </div>

      {/* Central triangle / prism */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg
          viewBox="0 0 200 180"
          fill="none"
          className="w-[120px] h-[108px] sm:w-[160px] sm:h-[144px] md:w-[200px] md:h-[180px] -translate-y-4"
        >
          <defs>
            <linearGradient id="prism-fill" x1="100" y1="0" x2="100" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="prism-stroke" x1="0" y1="0" x2="200" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <polygon
            points="100,10 10,170 190,170"
            fill="url(#prism-fill)"
            stroke="url(#prism-stroke)"
            strokeWidth="1"
          />
          {/* Inner highlight */}
          <polygon
            points="100,30 30,160 170,160"
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="0.5"
          />
        </svg>
      </div>

      {/* Subtle light rays from top of triangle */}
      <div
        className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[2px] h-[30%]"
        style={{
          background: "linear-gradient(to bottom, rgba(255,255,255,0.2), transparent)",
        }}
      />
    </div>
  );
}
