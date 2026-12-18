import './Arcade.css';
import { Lace } from '../../ui';
import creamistryThumbnail from '../../../images/arcade/creamistry-thumbnail.png';
import monsterThumbnail from '../../../images/arcade/monster-thumbnail.png';
import pixelConsole from '../../../images/arcade/pixel-console.png';
import comingSoon from '../../../images/arcade/coming-soon.png';

const GAMES = [
  {
    title: 'Creamistry',
    emoji: '🍦',
    blurb: 'Translate customers’ orders and serve the right ice cream before they lose patience.',
    img: creamistryThumbnail,
    href: 'https://jjl418.github.io/CreamistryGame/',
  },
  {
    title: 'Monster Bartender',
    emoji: '🍸',
    blurb: 'A 2.5D horror bar: serve the right drink, or the customer gets you first.',
    img: monsterThumbnail,
    href: 'https://jjl418.github.io/MonsterBartenderGame/',
  },
];

function Arcade() {
  return (
    <main className="page arcade">
      <h1 className="page-heading">
        Arcade <img src={pixelConsole} className="console-img" alt="" />
      </h1>
      <p className="page-sub">⋆˚࿔ playable in your browser · insert coin ▸</p>

      <div className="arcade-grid">
        {GAMES.map((g) => (
          <a key={g.title} href={g.href} className="stamp arcade-card">
            <div className="stamp-inner">
              <div className="arcade-thumb">
                <img src={g.img} alt={`${g.title} screenshot`} />
                <span className="arcade-play">▶ PLAY</span>
              </div>
              <div className="arcade-info">
                <h2>{g.title} {g.emoji}</h2>
                <p>{g.blurb}</p>
              </div>
            </div>
          </a>
        ))}

        <div className="stamp arcade-card soon">
          <div className="stamp-inner">
            <div className="arcade-thumb"><img src={comingSoon} alt="" /></div>
            <div className="arcade-info">
              <h2>Coming soon ✨</h2>
              <p>Something new is in the oven. 🧁</p>
            </div>
          </div>
        </div>
      </div>

      <Lace />
    </main>
  );
}

export default Arcade;
