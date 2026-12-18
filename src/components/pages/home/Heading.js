import { useTypewriter, Cursor } from 'react-simple-typewriter';
import { Stickers, Pixel } from '../../ui';
import './Heading.css';

const STICKERS = ['bow', 'strawberry', 'cupcake', 'heart', 'icecream', 'star', 'candy', 'flower', 'envelope', 'controller', 'mushroom', 'sparkle', 'bunny', 'bow'];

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
        <Stickers items={STICKERS} px={3} className="home-stickers" />
        <div className="home-cake" aria-hidden="true">
          <span className="home-cake-big"><Pixel name="cake" px={6} /></span>
          <span className="home-cake-pop"><Pixel name="mushroom" px={6} /></span>
        </div>
      </div>
    </main>
  );
}

export default Heading;
