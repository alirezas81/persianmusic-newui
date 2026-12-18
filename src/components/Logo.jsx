export default function Logo({ compact = false }) {
  return (
    <a className={`brand ${compact ? 'brand--compact' : ''}`} href="#home" aria-label="پرسین موزیک، صفحهٔ خانه">
      <span className="brand__mark" aria-hidden="true">
        <svg viewBox="0 0 40 40" fill="none">
          <path d="M15 28V11.5L29 8v16.5" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="10.5" cy="29" rx="5.5" ry="4" fill="currentColor" />
          <ellipse cx="24.5" cy="25.5" rx="5.5" ry="4" fill="currentColor" />
          <path d="M15 16l14-3.5" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      </span>
      <span className="brand__copy">
        <strong>پرسین موزیک</strong>
        {!compact && <small>PERSIAN MOOZEK</small>}
      </span>
    </a>
  );
}
