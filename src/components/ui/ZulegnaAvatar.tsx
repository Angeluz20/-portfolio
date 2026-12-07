export function ZulegnaAvatar({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <path d="M10 64c0-15 9-23 22-23s22 8 22 23z" fill="#5f9e6e" />
      <path d="M25 41h14l-7 9z" fill="#f1e6d0" />
      <circle cx="32" cy="52" r="1.6" fill="#e0b04a" />
      <circle cx="32" cy="58" r="1.6" fill="#e0b04a" />
      <path d="M18 27l-9-7 1 13z" fill="#f1c9a0" />
      <path d="M46 27l9-7-1 13z" fill="#f1c9a0" />
      <circle cx="32" cy="29" r="14" fill="#f1c9a0" />
      <path d="M18 28c0-13 8-17 14-17s14 4 14 17c-4-6-9-9-14-9s-10 3-14 9z" fill="#6a4430" />
      <circle cx="23" cy="14" r="5" fill="#6a4430" />
      <circle cx="32" cy="11" r="5" fill="#6a4430" />
      <circle cx="41" cy="14" r="5" fill="#6a4430" />
      <circle cx="27" cy="30" r="1.8" fill="#2a2018" />
      <circle cx="37" cy="30" r="1.8" fill="#2a2018" />
      <circle cx="32" cy="33" r="1.7" fill="#e9b48a" />
      <path d="M28 37q4 3 8 0" stroke="#a86a4a" fill="none" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}
