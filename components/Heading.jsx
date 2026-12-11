export default function Heading({ tag, a, b, text, center = true }) {
  return (
    <div className={center ? "text-center" : ""}>
      <span className="pill">{tag}</span>
      <h2 className="mt-4 text-4xl font-extrabold md:text-6xl">{a} <span className="text-brand">{b}</span></h2>
      <svg viewBox="0 0 260 14" className={`mt-1 h-3 w-56 text-brand ${center ? "mx-auto" : ""}`}><path d="M4 9C60 2 170 2 256 7M30 12C100 6 180 6 230 10" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
      {text && <p className={`mt-4 max-w-2xl text-lg text-muted ${center ? "mx-auto" : ""}`}>{text}</p>}
    </div>
  );
}
