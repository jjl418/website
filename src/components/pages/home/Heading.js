import { useTypewriter, Cursor } from 'react-simple-typewriter';
import { Stickers } from '../../ui';
import './Heading.css';

const STICKERS = ['🎀', '🍓', '🧁', '💗', '🍰', '⭐', '🍬', '🌸', '💌', '🎮', '🍡', '✨', '🐰', '🎀'];

function Heading() {
  const [text] = useTypewriter({
    words: ["Hi, I'm Julianne Lee"],
    loop: 0,
    typeSpeed: 90,
    deleteSpeed: 45,
    delaySpeed: 2200,
  });

  return (
    <main className="page home">
      <div className="home-hero">
        <h1 className="page-heading home-title">
          {text}
          <Cursor cursorStyle="♡" />
        </h1>
        <p className="home-tagline">⋆˚✿˖° game developer &amp; tech artist °˖✿˚⋆</p>
        <Stickers items={STICKERS} className="home-stickers" />
        <div className="home-cake" aria-hidden="true">
          <span className="home-cake-big">🎂</span>
          <span className="home-cake-pop">🍭</span>
        </div>
      </div>
    </main>
  );
}

export default Heading;
