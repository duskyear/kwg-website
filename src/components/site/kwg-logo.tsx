interface KwgLogoProps {
  className?: string;
}

export function KwgLogo({ className }: KwgLogoProps) {
  return (
    <span
      aria-label="KWG logo"
      className={className}
      role="img"
    >
      <img
        alt=""
        aria-hidden="true"
        className="h-full w-full object-contain"
        decoding="async"
        draggable={false}
        src="/kwg-logo.png"
      />
    </span>
  );
}
