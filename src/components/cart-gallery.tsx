"use client";

import Image from "next/image";
import { useState } from "react";
import { publicAssetPath } from "@/lib/paths";
import type { CartPhoto } from "@/lib/site";

export function CartGallery({ photos }: { photos: CartPhoto[] }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className="cart-album" data-paused={paused}>
      <div className="album-toolbar wrap">
        <p>Our cart, ready for your celebration.</p>
        <button
          className="album-toggle"
          type="button"
          aria-controls="cart-album-track"
          aria-pressed={paused}
          onClick={() => setPaused(!paused)}
        >
          <span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span>
          {paused ? "Resume gallery" : "Pause gallery"}
        </button>
      </div>
      <div className="album-viewport">
        <div className="album-track" id="cart-album-track">
          {[false, true].map((duplicate) => (
            <div className="album-group" key={String(duplicate)} aria-hidden={duplicate || undefined}>
              {photos.map((photo) => (
                <figure className="album-photo" key={photo.id}>
                  <a
                    className="album-photo-link"
                    href={publicAssetPath(photo.src)}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={duplicate ? -1 : 0}
                    aria-label={`View full photo: ${photo.caption}`}
                  >
                    <Image
                      src={publicAssetPath(photo.src)}
                      alt={duplicate ? "" : photo.alt}
                      fill
                      sizes="(max-width: 700px) 82vw, 420px"
                      unoptimized
                      style={{ objectPosition: photo.position, transform: `scale(${photo.zoom ?? 1})`, transformOrigin: photo.position }}
                    />
                    <span className="album-photo-open" aria-hidden="true">↗</span>
                  </a>
                  <figcaption><span>{photo.caption}</span><span>{photo.detail}</span></figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
      <p className="album-hint wrap">A closer look at our setup. Tap a photo to see it in full.</p>
    </div>
  );
}
