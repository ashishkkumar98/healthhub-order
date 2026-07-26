import type { SVGProps } from "react";

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function MedicineBagArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 96 88" role="img" aria-label="Medicine bag illustration" {...props}>
      <g {...base}>
        <path d="M18 30h44l-4 44a6 6 0 0 1-6 6H28a6 6 0 0 1-6-6L18 30Z" fill="currentColor" fillOpacity="0.18" />
        <path d="M30 30v-6a10 10 0 0 1 20 0v6" />
        <path d="M40 46v18M31 55h18" strokeWidth="4" stroke="#FDFDFD" />
        <rect x="60" y="10" width="26" height="14" rx="7" transform="rotate(-18 60 10)" />
        <path d="M67 13.5 78 10" transform="rotate(-18 60 10)" />
        <rect x="66" y="44" width="20" height="26" rx="5" />
        <path d="M70 44v-5h12v5M70 54h12" />
      </g>
    </svg>
  );
}

export function BlisterPackArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" role="img" aria-label="Tablet strip" {...props}>
      <g {...base}>
        <rect x="8" y="12" width="32" height="24" rx="6" transform="rotate(-12 24 24)" />
        <g>
          <circle cx="18" cy="19" r="2.4" />
          <circle cx="26" cy="17" r="2.4" />
          <circle cx="34" cy="15" r="2.4" />
          <circle cx="20" cy="28" r="2.4" />
          <circle cx="28" cy="26" r="2.4" />
          <circle cx="36" cy="24" r="2.4" />
        </g>
      </g>
    </svg>
  );
}

export function BottleArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" role="img" aria-label="Medicine bottle" {...props}>
      <g {...base}>
        <path d="M17 8h12v6H17z" />
        <rect x="13" y="14" width="20" height="26" rx="5" />
        <rect x="17" y="21" width="12" height="9" rx="2" />
        <circle cx="34" cy="35" r="6" />
        <path d="M31 35h6" />
      </g>
    </svg>
  );
}

export function PrescriptionFileArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" role="img" aria-label="Prescription file" {...props}>
      <g {...base}>
        <rect x="12" y="8" width="40" height="48" rx="6" />
        <path d="M20 22h16M20 30h24M20 38h20M20 46h12" />
      </g>
    </svg>
  );
}

export function EmptyBagArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" role="img" aria-label="Empty cart" {...props}>
      <g {...base}>
        <path d="M12 16h24l-2.5 24a5 5 0 0 1-5 4.5h-9A5 5 0 0 1 14.5 40L12 16Z" />
        <path d="M19 16v-4a5 5 0 0 1 10 0v4" />
      </g>
    </svg>
  );
}

export function CategoryArt({
  icon,
  ...props
}: { icon: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" role="presentation" {...props}>
      <g {...base}>
        {icon === "pain" && (
          <>
            <rect x="3" y="8" width="13" height="8" rx="4" transform="rotate(-20 9.5 12)" />
            <path d="M8 8.2 12 15" transform="rotate(-20 9.5 12)" />
            <circle cx="18" cy="16" r="4" />
          </>
        )}
        {icon === "diabetes" && (
          <>
            <rect x="6" y="3" width="12" height="13" rx="3" />
            <path d="M9 8h6M12 16v5M10 21h4" />
          </>
        )}
        {icon === "heart" && (
          <>
            <path d="M12 20s-7-4.4-7-9.4A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 7 3.6c0 5-7 9.4-7 9.4Z" />
            <path d="M6 13h3l1.5-2.5L13 15l1.5-2h3.5" />
          </>
        )}
        {icon === "vitamins" && (
          <>
            <path d="M9 3h6v3H9z" />
            <rect x="7" y="6" width="10" height="15" rx="4" />
            <path d="M12 16c0-2.5 2-4 4-4 0 2.5-1.8 4-4 4Z" />
          </>
        )}
        {icon === "baby" && (
          <>
            <circle cx="12" cy="12" r="8" />
            <path d="M9.5 11h.01M14.5 11h.01M9.5 15c1.6 1.3 3.4 1.3 5 0" />
          </>
        )}
        {icon === "skin" && (
          <>
            <path d="M12 4s5 5.6 5 9a5 5 0 0 1-10 0c0-3.4 5-9 5-9Z" />
            <path d="M19 4.5 19.6 6l1.4.6-1.4.6L19 8.7l-.6-1.5L17 6.6l1.4-.6L19 4.5Z" />
          </>
        )}
      </g>
    </svg>
  );
}
