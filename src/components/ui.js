import React, { useState } from 'react';
import { Pixel, isSprite } from './pixel';

export { Pixel };

/** Myspace-style box with a striped pink title bar. */
export function Box({ title, deco = 'heart', tone, pattern, className = '', children, as: Tag = 'section' }) {
  return (
    <Tag className={`box ${className}`}>
      {title && (
        <h2 className={`box-title ${tone || ''}`}>
          <span>{title}</span>
          <span className="box-deco" aria-hidden="true">{isSprite(deco) ? <Pixel name={deco} size={16} /> : deco}</span>
        </h2>
      )}
      <div className={`box-body ${pattern ? `pat-${pattern}` : ''}`}>{children}</div>
    </Tag>
  );
}

/** Row of decorative emoji stickers. */
export function Stickers({ items, className = '', px = 2 }) {
  return (
    <div className={`stickers ${className}`} aria-hidden="true">
      {items.map((s, i) => <span key={i}>{isSprite(s) ? <Pixel name={s} px={px} /> : s}</span>)}
    </div>
  );
}

export function Lace() {
  return <div className="lace" role="separator" />;
}

/** Simple image carousel with prev/next and dots. */
export function Carousel({ images, captions, alt = '' }) {
  const [i, setI] = useState(0);
  const n = images.length;
  const go = (d) => setI((i + d + n) % n);

  return (
    <div className="carousel">
      <div className="carousel-stage">
        <img src={images[i]} alt={captions?.[i] || `${alt} ${i + 1} of ${n}`} />
      </div>
      {n > 1 && (
        <div className="carousel-nav">
          <button className="btn ghost" onClick={() => go(-1)} aria-label="Previous image">◂</button>
          <div className="carousel-dots">
            {images.map((_, k) => (
              <button
                key={k}
                aria-label={`Image ${k + 1}`}
                aria-current={k === i}
                onClick={() => setI(k)}
              />
            ))}
          </div>
          <button className="btn ghost" onClick={() => go(1)} aria-label="Next image">▸</button>
        </div>
      )}
      {captions?.[i] && <p className="carousel-caption">{captions[i]}</p>}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <Pixel name="bow" size={14} /> made with <Pixel name="heart" size={12} /> by Julianne Lee · {new Date().getFullYear()} <Pixel name="bow" size={14} />
    </footer>
  );
}
