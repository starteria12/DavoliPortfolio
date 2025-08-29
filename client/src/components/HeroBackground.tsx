import { SVGHotspots } from './SVGHotspots';

type Props = {
  src: string;
  alt?: string;
  /** Se true, usa un layer sfocato di riempimento dietro per evitare bande. */
  withBlurFill?: boolean;
  /** Se true, mostra gli hotspot SVG interattivi. */
  withHotspots?: boolean;
  /** Larghezza dell'immagine per il viewBox SVG. */
  imageWidth?: number;
  /** Altezza dell'immagine per il viewBox SVG. */
  imageHeight?: number;
  className?: string;
};

export default function HeroBackground({
  src,
  alt = "Background",
  withBlurFill = true,
  withHotspots = false,
  imageWidth = 1536,
  imageHeight = 1024,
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
      
      {withHotspots && (
        <SVGHotspots 
          backgroundImage={src}
          imageWidth={imageWidth}
          imageHeight={imageHeight}
        />
      )}
    </div>
  );
}