import './AboutMe.css';
import { Box, Stickers, Lace, Pixel } from '../../ui';
import my_face from '../../../images/about_me/me.jpg';
import linkedinlogo from '../../../images/about_me/LI-In-Bug.png';
import githublogo from '../../../images/about_me/github-mark-white.png';

const LANGS = ['C++', 'C#', 'C', 'Java', 'JavaScript', 'HTML', 'CSS'];
const TOOLS = ['Unity', 'Maya', 'Photoshop', 'Procreate'];

function AboutMe() {
  return (
    <main className="page about">
      <h1 className="page-heading">About Me <Pixel name="bunny" size={40} /></h1>
      <p className="page-sub">˚₊‧꒰ა a little about who's behind the pixels ໒꒱ ‧₊˚</p>

      <div className="about-grid">
        <Box title="profile.exe" deco="star" pattern="gingham" className="about-profile">
          <div className="about-id">
            <div className="frame about-photo">
              <img src={my_face} alt="Julianne Lee" />
            </div>
            <div className="about-id-text">
              <h2 className="about-name">Julianne Lee</h2>
              <p className="about-status"><span className="online-dot" /> ONLINE! <span>"making games ♡"</span></p>
              <dl className="about-facts">
                <dt>Major</dt><dd>CS Games</dd>
                <dt>Focus</dt><dd>Tech Art</dd>
                <dt>School</dt><dd>USC Viterbi, Class of 2024</dd>
                <dt>GPA</dt><dd>3.42</dd>
              </dl>
            </div>
          </div>
        </Box>

        <Box title="about me" deco="bow" pattern="dots" className="about-bio">
          <p>
            Hi! I'm Julianne, an aspiring game developer from USC. I majored in
            CS Games with a specialization in Tech Art, so I love working right
            where code meets art.
          </p>
          <p>
            I'm trilingual (English, Korean, and Chinese), and when I'm not
            building games I'm usually drawing or playing them.
          </p>
          <Stickers items={['controller', 'palette', 'strawberry', 'heart', 'cupcake', 'sparkle']} className="about-stickers" />
        </Box>

        <Box title="skills" deco="star" tone="lilac" pattern="lilac-gingham" className="about-skills">
          <h3 className="about-label">Languages</h3>
          <ul className="chips">{LANGS.map((s) => <li key={s}>{s}</li>)}</ul>
          <h3 className="about-label">Tools</h3>
          <ul className="chips">{TOOLS.map((s) => <li key={s}>{s}</li>)}</ul>
          <h3 className="about-label">Hobbies</h3>
          <ul className="chips"><li><Pixel name="palette" size={14} /> Drawing</li><li><Pixel name="controller" size={12} /> Gaming</li></ul>
        </Box>

        <Box title="contacting julianne" deco="envelope" pattern="mint-dots" className="about-contact">
          <h3 className="about-label">Email</h3>
          <a className="about-email" href="mailto:juliannejisulee@gmail.com">
            juliannejisulee@gmail.com
          </a>
          <div className="about-socials">
            <a className="btn ghost" href="https://www.linkedin.com/in/julianne-l-ab93451bb" target="_blank" rel="noreferrer">
              <img src={linkedinlogo} alt="" /> LinkedIn
            </a>
            <a className="btn about-gh" href="https://github.com/jjl418" target="_blank" rel="noreferrer">
              <img src={githublogo} alt="" /> GitHub
            </a>
          </div>
        </Box>
      </div>

      <Lace />
    </main>
  );
}

export default AboutMe;
