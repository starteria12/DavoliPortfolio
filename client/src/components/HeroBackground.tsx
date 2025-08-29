type Props = {
  src: string;
  alt?: string;
  /** Se true, usa un layer sfocato di riempimento dietro per evitare bande. */
  withBlurFill?: boolean;
  className?: string;
};

export default function HeroBackground({
  src,
  alt = "Background",
  withBlurFill = true,
  className = "",
}: Props) {
  return (
    <div className={`hero-bg ${className}`} aria-hidden="true">
      {withBlurFill && (
        <img
          src={src}
          alt=""
          aria-hidden="true"
          className="hero-bg__fill"
          decoding="async"
          loading="eager"
        />
      )}
      <img
        src={src}
        alt={alt}
        className="hero-bg__image"
        decoding="async"
        loading="eager"
      />
    </div>
  );
}