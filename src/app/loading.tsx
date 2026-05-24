export default function Loading() {
  return (
    <div className="container flex min-h-[60vh] items-center justify-center py-20">
      <div className="flex flex-col items-center gap-4 text-brand-700/70">
        <div className="relative h-14 w-14">
          <div className="absolute inset-0 animate-ping rounded-full bg-brand-200/60" />
          <div className="absolute inset-2 grid place-items-center rounded-full bg-brand-600 text-white">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
        <span className="text-sm">Yuklanmoqda...</span>
      </div>
    </div>
  );
}
