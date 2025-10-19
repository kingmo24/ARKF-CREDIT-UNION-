export default function Spinner() {
  return (
    <div className="fixed inset-0 grid place-items-center bg-white/70 backdrop-blur-sm z-50">
      <svg width="70" height="70" viewBox="0 0 60 60" fill="none" className="animate-[spin_4s_linear_infinite]">
        <defs>
          <linearGradient id="g" x1="32.1" y1="53.1" x2="2.7" y2="30.7" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3DA542"/>
            <stop offset="1" stopColor="#3DA542" stopOpacity="0.15"/>
          </linearGradient>
        </defs>
        <path
          d="M30 58C45.464 58 58 45.464 58 30C58 14.536 45.464 2 30 2C14.536 2 2 14.536 2 30"
          stroke="url(#g)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <animate attributeName="stroke-dasharray" values="25;180;25" dur="1s" repeatCount="indefinite"/>
        </path>
      </svg>
    </div>
  );
}
