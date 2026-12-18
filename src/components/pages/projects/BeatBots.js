import React, { useState } from 'react';
import title from '../../../images/beatbots/title.png';

/* Flip to true once the WebGL build is in public/BeatBotsGame/. */
export const BEATBOTS_WEB_BUILD = true;
export const BEATBOTS_ITCH = 'https://bird-e.itch.io/beat-bots';
export const BEATBOTS_PLAY_URL = `${process.env.PUBLIC_URL}/BeatBotsGame/index.html`;

/** Title screen that turns into the playable game (or links to itch.io for the download). */
export default function BeatBotsPlay() {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div className="bb-frame">
        <iframe src={BEATBOTS_PLAY_URL} title="Beat Bots (playable)" allow="autoplay; fullscreen" allowFullScreen />
      </div>
    );
  }

  return (
    <div className="bb-cover">
      <img src={title} alt="Beat Bots title screen" />
      <div className="bb-cover-cta">
        {BEATBOTS_WEB_BUILD ? (
          <button className="btn" onClick={() => setPlaying(true)}>▶ Play in your browser</button>
        ) : (
          <a className="btn" href={BEATBOTS_ITCH} target="_blank" rel="noreferrer">Download on itch.io ↗</a>
        )}
        <span className="bb-cover-note">{BEATBOTS_WEB_BUILD ? 'Sound on! Click inside the game first so it can hear your keys.' : 'Windows download'}</span>
      </div>
    </div>
  );
}
