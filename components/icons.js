export function ArrowIcon({ className = "" }) {
  return <svg className={className} aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}

export function MenuIcon({ open = false }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24">{open ? <path d="M5 5l14 14M19 5 5 19" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>;
}

export function MapPinIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
}

export function CalendarIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 3v3M19 3v3M3 9h18M4 5h16v16H4z" /></svg>;
}

export function BirdPattern({ className = "" }) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 220 220">
      <path d="M42 135c16-39 38-61 66-66-7 21-4 36 9 46 8-35 24-58 48-69-2 31-11 57-28 79 19-10 36-10 52 0-18 21-44 32-76 33-21 22-50 30-85 24 10-12 15-28 14-47Z" />
      <path d="M94 157c24-12 42-29 54-52M65 134c11 2 20 7 27 15M111 78c9 0 16 3 22 9" />
      <circle cx="70" cy="116" r="4" />
    </svg>
  );
}
