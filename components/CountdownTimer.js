"use client";

export default function CountdownTimer({ countdown }) {
  return (
    <div className="flex justify-center gap-4 md:gap-8 mb-12">
      {Object.entries(countdown).map(([unit, value]) => (
        <div key={unit} className="text-center">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-3 md:px-6 md:py-4 min-w-17.5 md:min-w-25">
            <span className="text-2xl md:text-4xl font-bold text-orange-500">
              {String(value).padStart(2, "0")}
            </span>
          </div>
          <p className="text-xs md:text-sm text-gray-500 mt-2 capitalize">{unit}</p>
        </div>
      ))}
    </div>
  );
}