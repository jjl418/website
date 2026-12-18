import React, { useState } from 'react';
import './Art.css';
import { Lace, Pixel } from '../../ui';

const ART = {
  '2D art': [
    { src: require('../../../images/art_images/hand study.png'), title: 'Hand study' },
    { src: require('../../../images/art_images/anime face.jpg'), title: 'Face study' },
    { src: require('../../../images/art_images/character.jpg'), title: 'Character' },
    { src: require('../../../images/project2_images/mb_gameplay.png'), title: 'Monster Bartender scene' },
  ],
  '3D art': [
    { src: require('../../../images/art_images/room.png'), title: 'Room' },
  ],
};

function Art() {
  const tabs = Object.keys(ART);
  const [tab, setTab] = useState(tabs[0]);
  const [open, setOpen] = useState(null);

  return (
    <main className="page art">
      <h1 className="page-heading">Art Gallery <Pixel name="palette" size={40} /></h1>
      <p className="page-sub">˚‧｡⋆ click any piece to see it bigger ⋆｡‧˚</p>

      <div className="art-tabs" role="tablist">
        {tabs.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            className={`btn ${tab === t ? 'active' : 'ghost'}`}
            onClick={() => setTab(t)}
          >
            <Pixel name={t === '2D art' ? 'palette' : 'star'} size={14} /> {t}
          </button>
        ))}
      </div>

      <div className="art-grid">
        {ART[tab].map((a) => (
          <button key={a.title} className="frame art-piece" onClick={() => setOpen(a)}>
            <img src={a.src} alt={a.title} loading="lazy" />
            <span className="art-title">{a.title}</span>
          </button>
        ))}
      </div>

      {open && (
        <div className="lightbox" onClick={() => setOpen(null)} role="dialog" aria-label={open.title}>
          <figure className="box lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <div className="box-title">
              <span>{open.title}</span>
              <button className="lightbox-close" onClick={() => setOpen(null)} aria-label="Close">✕</button>
            </div>
            <img src={open.src} alt={open.title} />
          </figure>
        </div>
      )}

      <Lace />
    </main>
  );
}

export default Art;
