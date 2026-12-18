import React, { useState } from 'react';
import './Projects.css';
import { useSearchParams } from 'react-router-dom';
import { Box, Carousel, Pixel } from '../../ui';
import creamistryThumb from '../../../images/arcade/creamistry-thumbnail.png';
import monsterThumb from '../../../images/arcade/monster-thumbnail.png';
import bbThumb from '../../../images/project3_images/BB_menu.png';
import triviaThumb from '../../../images/project4_images/Page1.png';
import DiscordSim from './DiscordSim';
import BeatBotsPlay, { BEATBOTS_ITCH, BEATBOTS_WEB_BUILD } from './BeatBots';
import bbbThumb from '../../../images/beatbots/title.png';
import bbbRobot from '../../../images/beatbots/robot.png';
import bbbRank from '../../../images/beatbots/rank_s.png';

/* ---------- CafeCocoa (Discord bot) ---------- */
import cocoaThumb from '../../../images/discord_bot/welcome/bella.jpg';

/* ---------- Project 1: Creamistry ---------- */
import p1_video from '../../../videos/p1_demo_video.mp4';
import rabbit from '../../../images/project1_images/rabbit2.png';
import mint from '../../../images/project1_images/mint_icecream.png';
import chocolate from '../../../images/project1_images/chocolate_icecream.png';
import strawberry from '../../../images/project1_images/strawberry_icecream.png';
import vanilla from '../../../images/project1_images/vanilla_icecream.png';
import cat_unknown from '../../../images/project1_images/cat_unknown.png';
import dog_unknown from '../../../images/project1_images/dog_unknown.png';
import rat_unknown from '../../../images/project1_images/rat_unknown.png';
import cat from '../../../images/project1_images/cat.png';
import dog from '../../../images/project1_images/dog.png';
import rat from '../../../images/project1_images/rat.png';

/* ---------- Project 2: Monster Bartender ---------- */
import p2_video from '../../../videos/Monster_Bartender_demo.mp4';
import chad_thumb from '../../../images/project2_images/chad_thumbnail.png';
import mummy_thumb from '../../../images/project2_images/mummy_thumbnail.png';
import lady_thumb from '../../../images/project2_images/lady_thumbnail.png';
import samurai_thumb from '../../../images/project2_images/samurai_thumbnail.png';
import statue_thumb from '../../../images/project2_images/statue_thumbnail.png';
import chad from '../../../images/project2_images/chad.png';
import mummy from '../../../images/project2_images/mummy.png';
import lady from '../../../images/project2_images/lady.png';
import samurai from '../../../images/project2_images/samurai.png';
import statue from '../../../images/project2_images/statue.png';
import chad_anim from '../../../videos/Animation_Monster1_Final.mp4';
import mummy_anim from '../../../videos/Animation_Monster2_Final.mp4';
import lady_anim from '../../../videos/Animation_Monster3_Final.mp4';
import samurai_anim from '../../../videos/Animation_Monster4_Final.mp4';
import statue_anim from '../../../videos/Animation_Monster5_Final.mp4';
import book_anim from '../../../videos/Book_Monster_Final.mp4';

/* ---------- Project 3: Bomb Buddies ---------- */
import p3_video from '../../../videos/BB_demo.mp4';
import bb_concept from '../../../images/project3_images/BB_concept.png';
import laugh_gif from '../../../images/project3_images/BB_laugh.gif';
import sad_gif from '../../../images/project3_images/BB_sad.gif';
import neutral_gif from '../../../images/project3_images/BB_neutral.gif';
import qr_image from '../../../images/project3_images/BB_QR.png';

/* ---------- Project 4: Trivia Game ---------- */
import p4_video from '../../../videos/Trivia-game_demo.mp4';

const pub = (file) => `${process.env.PUBLIC_URL}/${encodeURI(file)}`;
const range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i + 1));

/* ---------- shared bits ---------- */
function Credits({ rows }) {
  return (
    <dl className="credits">
      {rows.map(([role, names]) => (
        <React.Fragment key={role}>
          <dt>{role}</dt>
          <dd>
            {[].concat(names).map((n) => (
              <span key={n} className={n === 'Julianne Lee' ? 'me' : ''}>{n}</span>
            ))}
          </dd>
        </React.Fragment>
      ))}
    </dl>
  );
}

/* #t=… makes the browser show a real frame instead of the black first frame */
function Video({ src, label, portrait, poster = 2, crop }) {
  return (
    <video
      className={`demo-video ${portrait ? 'portrait' : ''} ${crop || ''}`}
      src={`${src}#t=${poster}`}
      controls
      playsInline
      preload="metadata"
      aria-label={label}
    />
  );
}

/**
 * One consistent layout for every project:
 *   header (title, tags, one-line pitch)
 *   hero  : demo video | overview + my role + links
 *   tabs  : Gallery / extras / Credits  (only one open at a time = tidy)
 */
function Showcase({ p, n, total }) {
  const sections = p.sections;
  const [open, setOpen] = useState(sections[0].label);
  const current = sections.find((s) => s.label === open);

  return (
    <article className="showcase" id={p.id}>
      <header className="showcase-header">
        {total > 1 && <span className="project-num">{p.kind === 'game' ? 'Game' : 'Project'} {n} of {total}</span>}
        <h2 className="project-title">{p.title} <Pixel name={p.emoji} size={40} /></h2>
        <p className="project-pitch">{p.pitch}</p>
        <ul className="chips">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
      </header>

      {(() => {
        const factsBox = (
          <Box title="quick facts" deco="star" tone="lilac" pattern="check" className={`hero-facts ${p.portrait ? '' : 'strip'}`}>
            <dl className="facts">
              {p.facts.map(([k, v]) => (
                <div key={k} className="fact"><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <div className="facts-stickers" aria-hidden="true">{p.stickers.map((n, i) => <Pixel key={i} name={n} px={2} />)}</div>
          </Box>
        );
        const tabs = (
          <div className="showcase-extras">
            <div className="showcase-tabs" role="tablist">
              {sections.map((s) => (
                <button
                  key={s.label}
                  role="tab"
                  aria-selected={open === s.label}
                  className={`btn ${open === s.label ? 'active' : 'ghost'}`}
                  onClick={() => setOpen(s.label)}
                >
                  <Pixel name={s.icon} size={14} /> {s.label}
                </button>
              ))}
            </div>
            <div className="box showcase-panel" role="tabpanel">
              <div className="box-body">{current.content}</div>
            </div>
          </div>
        );
        if (p.demo) {
          return (
            <>
              <Box title={p.demoTitle} deco="sparkle" pattern="stripes" className="hero-demo">
                {p.demoHint && <p className="panel-hint">{p.demoHint}</p>}
                {p.demo}
                {p.demoNote && <p className="demo-disclaimer">{p.demoNote}</p>}
                {p.links && <div className="link-row">{p.links}</div>}
              </Box>
              <div className="showcase-duo">
                <Box title={p.kind === 'game' ? 'about the game' : 'about the project'} deco={p.emoji} pattern="gingham">{p.overview}</Box>
                <Box title={p.roleTitle} deco="heart" tone="lilac" pattern="dots">{p.role}</Box>
              </div>
              {factsBox}
              {tabs}
            </>
          );
        }
        return (
          <>
            <div className={`showcase-hero ${p.portrait ? 'is-portrait' : ''}`}>
              <div className="hero-left">
                <Box title="demo video" deco="controller" pattern="stripes" className="hero-video">
                  <Video src={p.video} label={`${p.title} demo`} portrait={p.portrait} poster={p.poster} />
                  {p.links && <div className="link-row">{p.links}</div>}
                </Box>
                {p.portrait && factsBox}
              </div>
              <div className="hero-info">
                <Box title={p.kind === 'game' ? 'about the game' : 'about the project'} deco={p.emoji} pattern="gingham">{p.overview}</Box>
                <Box title={p.roleTitle} deco="heart" tone="lilac" pattern="dots">
                  {p.role}
                </Box>
                {/* tall phone videos leave room on the right: put the extras there */}
                {p.portrait && tabs}
              </div>
            </div>
            {!p.portrait && factsBox}
            {!p.portrait && tabs}
          </>
        );
      })()}
    </article>
  );
}

/* ---------- Project 1: Creamistry ---------- */
const P1_CHARS = [
  { name: 'Mr. Cat', img: cat, hidden: cat_unknown, info: { role: 'Customer', gender: 'Male', appears: 'All levels', difficulty: 'Easy' } },
  { name: 'Ms. Dog', img: dog, hidden: dog_unknown, info: { role: 'Customer', gender: 'Female', appears: 'Levels 2–3', difficulty: 'Medium' } },
  { name: 'Mr. Rat', img: rat, hidden: rat_unknown, info: { role: 'Customer', gender: 'Male', appears: 'Level 3', difficulty: 'Hard' } },
];

function CreamistryCharacters() {
  const [c, setC] = useState(0);
  const ch = P1_CHARS[c];
  return (
    <div className="char-layout">
      <div>
        <p className="panel-hint">Tap a silhouette to meet the customer ♡</p>
        <div className="char-picker">
          {P1_CHARS.map((x, i) => (
            <button key={x.name} className={`char-btn ${i === c ? 'active' : ''}`} onClick={() => setC(i)} aria-label={x.name}>
              <img src={i === c ? x.img : x.hidden} alt="" />
            </button>
          ))}
        </div>
        <div className="icecreams" aria-hidden="true">
          {[mint, strawberry, vanilla, chocolate].map((s, i) => <img key={i} src={s} alt="" />)}
        </div>
      </div>
      <div className="char-card">
        <img src={ch.img} alt={ch.name} />
        <div>
          <h3>{ch.name}</h3>
          <dl className="mini-facts">
            {Object.entries(ch.info).map(([k, v]) => (
              <React.Fragment key={k}><dt>{k}</dt><dd>{v}</dd></React.Fragment>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}

/* ---------- Project 2: Monster Bartender ---------- */
const P2_CHARS = [
  { name: 'Chad', thumb: chad_thumb, img: chad, anim: chad_anim },
  { name: 'Mummy', thumb: mummy_thumb, img: mummy, anim: mummy_anim },
  { name: 'Lady', thumb: lady_thumb, img: lady, anim: lady_anim },
  { name: 'Samurai', thumb: samurai_thumb, img: samurai, anim: samurai_anim },
  { name: 'Statue', thumb: statue_thumb, img: statue, anim: statue_anim },
  { name: 'Book demon', anim: book_anim },
];

function MonsterCharacters() {
  const [c, setC] = useState(0);
  const ch = P2_CHARS[c];
  return (
    <div className="monster">
      {/* thumbnail strip: every monster (and the book) as a labelled tile */}
      <div className="monster-strip" role="group" aria-label="Choose a monster">
        {P2_CHARS.map((x, i) => (
          <button key={x.name} className={`monster-tile ${i === c ? 'active' : ''}`} onClick={() => setC(i)}>
            {x.thumb
              ? <img src={x.thumb} alt="" />
              : <video src={`${x.anim}#t=1.2`} muted playsInline preload="metadata" tabIndex={-1} aria-hidden="true" />}
            <span>{x.name}</span>
          </button>
        ))}
      </div>

      {/* two equal 16:9 panels side by side: character card | animation */}
      <div className="monster-pair">
        <figure className="monster-panel">
          {ch.img ? (
            <img src={ch.img} alt={`${ch.name} character card`} />
          ) : (
            <div className="monster-note">
              <span className="monster-note-tag">Bonus enemy</span>
              <h3>The Book Demon</h3>
              <p>Stare at the recipe book for too long and this demon comes for you.</p>
            </div>
          )}
          <figcaption>{ch.img ? 'Character card' : 'How it works'}</figcaption>
        </figure>
        <figure className="monster-panel">
          <video key={ch.name} src={`${ch.anim}#t=1`} controls playsInline preload="metadata" aria-label={`${ch.name} animation`} />
          <figcaption>{ch.img ? 'Killing animation 💀' : 'Book demon animation 📖'}</figcaption>
        </figure>
      </div>
    </div>
  );
}

const PROJECTS = [
  {
    facts: [['Genre', 'Restaurant sim'], ['Platform', 'Mobile'], ['Engine', 'Unity'], ['Team', 'Solo'], ['Levels', '3'], ['Art', 'Procreate']],
    stickers: ['icecream', 'bunny', 'strawberry', 'cupcake', 'heart'],
    kind: 'game', id: 'creamistry', n: 1, title: 'Creamistry', emoji: 'icecream', thumb: creamistryThumb,
    pitch: 'Serve ice cream to customers who don\u2019t speak your language.',
    tags: ['Unity', 'Mobile', 'Solo project', 'Art + Engineering'],
    video: p1_video, portrait: true, poster: 3,
    overview: (
      <p>
        A single-player mobile restaurant game with 3 levels. Each level introduces a
        new customer, and your job is to serve every order before they get impatient.
        The catch: customers don't speak your language, so you translate their orders
        with a translation book.
      </p>
    ),
    roleTitle: 'my role: everything!',
    role: <p>Solo project: I made all of the art in Procreate and engineered the game in Unity.</p>,
    sections: [
      { label: 'Gallery', icon: 'sparkle', content: (
        <Carousel
          images={['creamistry_menu', 'creamistry_gameplay1', 'creamistry_gameplay2', 'next_level', 'win', 'lose', 'tutorial1', 'tutorial2', 'tutorial3']
            .map((f) => require(`../../../images/project1_images/${f}.png`))}
          alt="Creamistry screenshot"
        />
      ) },
      { label: 'Characters', icon: 'bunny', content: <CreamistryCharacters /> },
      { label: 'Credits', icon: 'heart', content: (
        <div className="credits-wrap">
          <Credits rows={[
            ['Artist', 'Julianne Lee'], ['Engineering', 'Julianne Lee'],
            ['Music', 'ElvGames (Unity Store)'], ['SFX', 'Soundsnap'],
            ['Made with', 'Unity'], ['Art software', 'Procreate'],
          ]} />
          <img src={rabbit} className="mascot" alt="" />
        </div>
      ) },
    ],
  },
  {
    facts: [['Genre', 'Horror restaurant'], ['Style', '2.5D'], ['Engine', 'Unity'], ['Team', 'With Berklee musicians'], ['Course', 'CTIN 489'], ['Art', 'Procreate']],
    stickers: ['cocktail', 'ghost', 'book', 'star', 'heart'],
    kind: 'game', id: 'monster-bartender', n: 2, title: 'Monster Bartender', emoji: 'cocktail', thumb: monsterThumb,
    pitch: 'Mix the right drink, or the customer gets you first.',
    tags: ['Unity', '2.5D', 'Horror', 'Team project', 'Artist'],
    video: p2_video,
    overview: (
      <p>
        A 2.5D horror restaurant game. Serve each monster the right drink before they
        run out of patience and kill you. Pick the wrong speech bubble and they'll kill
        you too. The recipe book helps, but stare at it too long and you'll summon a
        book demon.
      </p>
    ),
    roleTitle: 'my role: artist',
    role: (
      <p>
        I was the artist on the team. An in-class project made
        with Berklee music students for <strong>CTIN 489: Intermediate Game Design and Production</strong>.
      </p>
    ),
    sections: [
      { label: 'Characters', icon: 'ghost', content: <MonsterCharacters /> },
      { label: 'Gallery', icon: 'sparkle', content: (
        <Carousel
          images={[
            require('../../../images/project2_images/mb_menu.png'),
            require('../../../images/project2_images/mb_gameplay.png'),
            require('../../../images/project2_images/mb_recipe.jpg'),
          ]}
          alt="Monster Bartender screenshot"
        />
      ) },
      { label: 'Credits', icon: 'heart', content: (
        <Credits rows={[
          ['Artist', 'Julianne Lee'], ['Engineering', 'Birdie Barr'],
          ['Sound producer', 'Moodin Jang'], ['Composers', ['Johnny Ho', 'Diego Gomez']],
          ['Sound designers', ['Johnny Ho', 'Diego Gomez', 'Moodin Jang', 'Xiaohe Zhao']],
          ['Made with', ['Unity', 'Procreate']],
        ]} />
      ) },
    ],
  },
  {
    facts: [['Genre', 'AR co-op party'], ['Platform', 'iOS'], ['Engine', 'Unity'], ['My role', 'Art Director'], ['Type', 'USC capstone']],
    stickers: ['bomb', 'sparkle', 'controller', 'star', 'heart'],
    kind: 'game', id: 'bomb-buddies', n: 3, title: 'Bomb Buddies', emoji: 'bomb', thumb: bbThumb,
    pitch: 'An AR party game where your phone might "explode."',
    tags: ['AR', 'Mobile', 'Co-op party game', 'Art Director', 'USC Capstone'],
    video: p3_video,
    overview: (
      <p>
        An AR mobile co-op party game in the spirit of Jackbox. A hacker forces you and
        your friends through mini games so your phones don't "explode": defuse virtual
        bombs hidden around your room, answer trivia with a friend, and trace shapes
        with the tip of your nose.
      </p>
    ),
    roleTitle: 'my role: art director',
    role: (
      <p>
        I assigned tasks, polished artwork for consistency, picked up short-handed
        tasks, added assets in Unity, gave feedback to fellow artists, and held routine
        check-ins with the director. My senior capstone (Advanced Game Project) at USC.
      </p>
    ),
    links: (
      <>
        <a className="btn" href="https://apps.apple.com/us/app/bomb-buddies-usc-games/id6443524416" target="_blank" rel="noreferrer">App Store ↗</a>
        <a className="btn ghost" href={pub('Bomb Buddies Credits.pdf')} download>Full credits</a>
      </>
    ),
    sections: [
      { label: 'Gallery', icon: 'sparkle', content: (
        <Carousel
          images={['BB_menu', 'BB_party_mode', 'BB_drawing_shapes', 'BB_bomb', 'BB_bestbuddies', 'BB_win', 'BB_lose']
            .map((f) => require(`../../../images/project3_images/${f}.png`))}
          captions={[
            'UI: Dorian Trinh · Menu art: Devis Lai · Logo: Julianne Lee',
            'UI: Dorian Trinh · Thumbnails: Annie Holley, Kylie Komori, Devis Lai',
            'Art: Kylie Komori',
            'UI: Dorian Trinh',
            'UI: Dorian Trinh · Board art: Boston Moreland',
            'UI: Dorian Trinh',
            'UI: Dorian Trinh',
          ]}
          alt="Bomb Buddies screenshot"
        />
      ) },
      { label: 'Concept art', icon: 'palette', content: (
        <div className="concept-grid">
          <figure>
            <img src={bb_concept} alt="Bomb Buddies concept art" />
            <figcaption>Concept design: Jenny Jiang · Render: Julianne Lee</figcaption>
          </figure>
          <figure>
            <div className="gif-row">
              <img src={laugh_gif} alt="Laughing animation" />
              <img src={sad_gif} alt="Sad animation" />
              <img src={neutral_gif} alt="Neutral animation" />
            </div>
            <figcaption>Animation line art: Nicole Wang · Render: Julianne Lee</figcaption>
          </figure>
        </div>
      ) },
      { label: 'Download', icon: 'envelope', content: (
        <div className="qr-row">
          <img src={qr_image} className="qr" alt="QR code for Bomb Buddies on the App Store" />
          <p>Scan to get Bomb Buddies on the App Store, or use the button above.</p>
        </div>
      ) },
    ],
  },
  {
    facts: [['Genre', 'Trivia'], ['Platform', 'Web'], ['Stack', 'React + MongoDB'], ['Modes', 'Single & multiplayer'], ['Team', '6 engineers']],
    stickers: ['star', 'book', 'controller', 'sparkle', 'heart'],
    kind: 'game', id: 'trivia-game', n: 4, title: 'Trivia Game', emoji: 'star', thumb: triviaThumb,
    pitch: 'A head-to-head trivia race built for the web.',
    tags: ['React', 'MongoDB', 'Web', 'Team project', 'Engineer'],
    video: p4_video,
    overview: (
      <p>
        A React web game: answer as many questions correctly as you can before time runs
        out. Singleplayer is for practice, while multiplayer uses MongoDB so two players
        can compete. Players can make an account to save their scores.
      </p>
    ),
    roleTitle: 'my role: engineer',
    role: (
      <p>
        I coded the game's backend and built the UI and frontend of the website,
        including color feedback for right and wrong answers and the button styling.
      </p>
    ),
    links: (
      <>
        <a className="btn" href="https://github.com/yashvijaju/trivia-game" target="_blank" rel="noreferrer">GitHub ↗</a>
        <a className="btn ghost" href={pub('Technical Specifications.pdf')} download>Tech spec</a>
        <a className="btn ghost" href={pub('Design.pdf')} download>Design doc</a>
      </>
    ),
    sections: [
      { label: 'Presentation', icon: 'book', content: (
        <Carousel images={range(14, (i) => require(`../../../images/project4_images/Page${i}.png`))} alt="Presentation slide" />
      ) },
      { label: 'Credits', icon: 'heart', content: (
        <Credits rows={[
          ['Engineers', ['Julianne Lee', 'Aneesh Sanghai', 'Unnati Goyal', 'Vaibhav Rungta', 'Will Wei', 'Yashvi Jaju']],
        ]} />
      ) },
    ],
  },
  {
    facts: [['Genre', 'Rhythm'], ['Platform', 'PC'], ['Engine', 'Unity'], ['Team', '5 people'], ['Event', 'GMTK Game Jam 2024'], ['Levels', '3']],
    stickers: ['controller', 'star', 'sparkle', 'heart', 'bow'],
    kind: 'game', id: 'beat-bots', n: 5, title: 'Beat Bots', emoji: 'controller', thumb: bbbThumb,
    pitch: 'Play the scales on the beat to build your robot, one part at a time.',
    tags: ['Unity', 'Rhythm', 'Game jam', 'Team project', 'Programming + Art + Music'],
    demo: <BeatBotsPlay />,
    demoTitle: 'play it!',
    links: BEATBOTS_WEB_BUILD && <a className="btn ghost" href={BEATBOTS_ITCH} target="_blank" rel="noreferrer">itch.io page ↗</a>,
    overview: (
      <>
        <p>
          A rhythm game made for the GMTK Game Jam 2024, where the theme was “Built to Scale.”
          Notes slide down colored tracks, and you hit the matching key right on the beat. Every
          scale you play adds a part to your robot: arms, legs, then the head.
        </p>
        <p>
          Play through three levels with cutscenes in between. Each hit is judged as perfect, good,
          ok or miss, and the results screen gives you a rank from S to D.
        </p>
      </>
    ),
    roleTitle: 'my role: code, art & music',
    role: (
      <p>
        I programmed the scoring and results screen, the level manager and mouse input, and designed
        levels. I also made art and UI, built a cutscene, added game juice, and composed music.
      </p>
    ),
    sections: [
      { label: 'How to play', icon: 'controller', content: (
        <div className="bb-howto">
          <ol>
            <li>Watch the notes slide toward the line on each colored track.</li>
            <li>Press the note's key (<kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> <kbd>F</kbd> <kbd>G</kbd>) right as it hits the line, and click the left mouse button for the drum beat.</li>
            <li>Nail the beat to snap the next robot part into place.</li>
            <li>Finish the song to see your rank. Can you get an S?</li>
          </ol>
          <div className="bb-howto-art" aria-hidden="true">
            <div className="bb-keys">
              {['red', 'orange', 'yellow', 'green', 'blue', 'mouse'].map((k) => (
                <img key={k} src={require(`../../../images/beatbots/key_${k}.png`)} alt="" />
              ))}
            </div>
            <div className="bb-howto-pics">
              <img src={bbbRobot} alt="" />
              <img src={bbbRank} alt="" />
            </div>
          </div>
        </div>
      ) },
      { label: 'Credits', icon: 'heart', content: (
        <Credits rows={[
          ['Programming', ['Coco', 'Birdie', 'Julianne Lee']],
          ['Art', ['Matt', 'Irene', 'Julianne Lee']],
          ['UI design', 'Irene'],
          ['Music', ['Julianne Lee', 'Soundsnap']],
          ['Made with', 'Unity'],
        ]} />
      ) },
    ],
  },
  {
    facts: [['Type', 'Discord bot'], ['Language', 'Python'], ['Library', 'discord.py'], ['Images', 'Pillow + easy_pil'], ['Database', 'PostgreSQL'], ['Team', 'Solo']],
    stickers: ['cake', 'cupcake', 'envelope', 'bow', 'heart'],
    kind: 'project', id: 'cafecocoa', n: 1, title: 'CafeCocoa', emoji: 'cake', thumb: cocoaThumb,
    pitch: 'A cozy café Discord bot: bake cakes, get birthday wishes, and show off your gamer ID.',
    tags: ['Python', 'discord.py', 'Pillow', 'PostgreSQL', 'Solo project', 'Art + Engineering'],
    demo: <DiscordSim />,
    demoTitle: 'try it out! (a pretend Discord server)',
    demoHint: 'Pick a channel, then click a command. Everything happens right here, nothing is sent anywhere ♡',
    demoNote: 'CafeCocoa demo, not affiliated with or endorsed by Discord.',
    overview: (
      <>
        <p>
          CafeCocoa is a Discord bot that makes images for a server. It greets new members
          with a welcome banner, and lets members bake a cake layer by layer. On a member's
          birthday, the character they picked brings them that cake. Members can also make
          gamer ID cards to share their in-game info.
        </p>
        <p>
          Every image is built on the fly: the bot stacks transparent art layers and then draws
          each member's avatar, username and details on top.
        </p>
      </>
    ),
    roleTitle: 'my role: everything!',
    role: (
      <p>
        Solo project: I drew the characters, banners, cake pieces and ID card designs, and
        programmed the bot in Python, from slash commands and the database to image
        generation and birthday scheduling.
      </p>
    ),
    sections: [
      { label: 'Commands', icon: 'book', content: (
        <dl className="command-list">
          {[
            ['/bake_cake', 'Five picks (flavor, icing, decor, candle, banner), each shown as a preview with buttons. The layers are combined into one cake.'],
            ['/show_cake', 'Posts your saved cake for the whole channel.'],
            ['/setup_birthday', 'Pick a character, then enter your birthday and UTC offset.'],
            ['/test_birthday', 'Preview your birthday card without waiting for the day.'],
            ['/register', 'Answer a few questions and upload a picture for your ID card.'],
            ['/customize_id', 'Choose from the bakery, coquette and mint card designs.'],
            ['/id @user', "Draws and posts anyone's ID card."],
            ['/update_…', 'Change any single field on your ID (username, game, pronouns and more).'],
            ['/set_welcome_channel', 'Server admins choose where welcome, goodbye and birthday messages go.'],
          ].map(([k, v]) => (
            <React.Fragment key={k}><dt><code>{k}</code></dt><dd>{v}</dd></React.Fragment>
          ))}
        </dl>
      ) },
      { label: 'Art', icon: 'palette', content: (
        <Carousel
          images={[
            ...['ace', 'bella', 'cece', 'doris'].map((c) => require(`../../../images/discord_bot/welcome_demo_${c}.jpg`)),
            ...['ace', 'bella', 'cece', 'doris'].map((c) => require(`../../../images/discord_bot/birthday/${c}.jpg`)),
            ...['coquette', 'bakery', 'mint'].map((b) => require(`../../../images/discord_bot/id/${b}.png`)),
          ]}
          captions={[
            'Welcome banner: Ace', 'Welcome banner: Bella', 'Welcome banner: Cece', 'Welcome banner: Doris',
            'Birthday card: Ace', 'Birthday card: Bella', 'Birthday card: Cece', 'Birthday card: Doris',
            'ID card: coquette', 'ID card: bakery', 'ID card: mint',
          ]}
          alt="CafeCocoa art"
        />
      ) },
      { label: 'How it works', icon: 'sparkle', content: (
        <ul className="how-list">
          <li><strong>Layered images:</strong> the cake pieces are same-size transparent PNGs that Pillow stacks with <code>alpha_composite</code>. The results are cropped into thumbnails for the choice buttons and cached when the bot starts.</li>
          <li><strong>Personalised cards:</strong> avatars are downloaded, cropped into circles and placed at set positions. Text is measured so long names wrap or get cut off neatly.</li>
          <li><strong>PostgreSQL:</strong> <code>asyncpg</code> stores profiles, finished cakes, birthdays and each server's channel settings.</li>
          <li><strong>Birthday scheduler:</strong> a background loop checks every member's birthday in their own UTC offset, and records when it last sent wishes so nobody gets them twice.</li>
          <li><strong>One thing at a time:</strong> a lock for each user stops overlapping commands. Prompts time out after 60 seconds and clean up after themselves.</li>
        </ul>
      ) },
    ],
  },
];

/* Each entry in PROJECTS has kind 'game' or 'project'; the tabs below filter on it. */
const CATEGORIES = [
  { key: 'games', kind: 'game', label: 'Games', icon: 'controller', sub: 'things you can play ♡' },
  { key: 'other', kind: 'project', label: 'Other Projects', icon: 'book', sub: 'bots, tools & code ♡' },
];

function Projects() {
  const [params, setParams] = useSearchParams();
  const category = CATEGORIES.find((c) => c.key === params.get('tab')) || CATEGORIES[0];
  const list = PROJECTS.filter((p) => p.kind === category.kind);

  const [picked, setPicked] = useState({});
  const activeId = picked[category.key] || list[0]?.id;
  const index = list.findIndex((p) => p.id === activeId);
  const project = list[index];

  const switchTab = (key) => setParams(key === CATEGORIES[0].key ? {} : { tab: key }, { replace: true });

  const pick = (id) => {
    setPicked((m) => ({ ...m, [category.key]: id }));
    // bring the showcase into view on small screens where the picker stacks
    requestAnimationFrame(() =>
      document.getElementById('showcase-anchor')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    );
  };

  return (
    <main className="page projects">
      <h1 className="page-heading">Projects <Pixel name="envelope" size={36} /></h1>

      <div className="category-tabs" role="tablist" aria-label="Project type">
        {CATEGORIES.map((c) => {
          const count = PROJECTS.filter((p) => p.kind === c.kind).length;
          const on = c.key === category.key;
          return (
            <button
              key={c.key}
              role="tab"
              aria-selected={on}
              className={`category-tab ${on ? 'active' : ''}`}
              onClick={() => switchTab(c.key)}
            >
              <Pixel name={c.icon} size={18} /> {c.label} <span className="category-count">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="category-sheet" role="tabpanel">
        <p className="page-sub category-sub">{category.sub}</p>

        {list.length === 0 ? (
          <Box title="coming soon" deco="sparkle" tone="lilac" pattern="dots" className="category-empty">
            <p>New projects are on the way. Check back soon! <Pixel name="cupcake" size={16} /></p>
          </Box>
        ) : (
          <>
            {list.length > 1 && (
              <nav className={`project-picker count-${Math.min(list.length, 4)}`} aria-label={`Choose a ${category.kind}`}>
                {list.map((p) => (
                  <button
                    key={p.id}
                    className={`stamp picker-card ${activeId === p.id ? 'active' : ''}`}
                    aria-pressed={activeId === p.id}
                    onClick={() => pick(p.id)}
                  >
                    <span className="stamp-inner">
                      <img src={p.thumb} alt="" />
                      <span className="picker-name">{p.title} <Pixel name={p.emoji} size={14} /></span>
                    </span>
                  </button>
                ))}
              </nav>
            )}

            <div id="showcase-anchor" />
            <Showcase key={project.id} p={project} n={index + 1} total={list.length} />
          </>
        )}
      </div>
    </main>
  );
}

export default Projects;
