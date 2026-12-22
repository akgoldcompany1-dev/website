type LogoProps = {
  className?: string;
  variant?: "compact" | "full" | "mark";
};

const sources = {
  compact: { src: "/brand/ak-gold-lockup-compact.png", width: 860, height: 227 },
  full: { src: "/brand/ak-gold-lockup.png", width: 960, height: 290 },
  mark: { src: "/brand/ak-gold-mark.png", width: 512, height: 430 },
} as const;

/**
 * Official AK Gold Company logo, keyed to transparency from the supplied artwork.
 * `compact` drops the tagline for the navigation bar; `full` keeps the complete
 * lockup for the footer and intro.
 */
export function Logo({ className = "", variant = "full" }: LogoProps) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={sources[variant].src}
      width={sources[variant].width}
      height={sources[variant].height}
      alt="AK Gold Company — Gold and Silver Buyers in Hyderabad"
      draggable={false}
      decoding="async"
      className={`brand-logo w-auto select-none ${className}`}
    />
  );
}
