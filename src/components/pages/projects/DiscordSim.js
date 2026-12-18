import React, { useCallback, useEffect, useRef, useState } from 'react';
import './DiscordSim.css';

/*
 * A pretend Discord server that replays how the CafeCocoa bot behaves.
 * Command names, prompts and replies are taken from the bot's own source (bot.py);
 * the images are stacked the same way Pillow composites them on the server.
 */

const img = (p) => require(`../../../images/discord_bot/${p}`);

const BOT_AVATAR = img('bot_avatar.png');
const SAMPLE_PHOTO = img('id_photo.png');
const USER_AVATAR = img('user_avatar.png');
const GOODBYE = img('goodbye.png');
const CHARACTERS = ['Ace', 'Bella', 'Cece', 'Doris'];
const WELCOME = Object.fromEntries(CHARACTERS.map((c) => [c, img(`welcome/${c.toLowerCase()}.jpg`)]));
const BIRTHDAY = Object.fromEntries(CHARACTERS.map((c) => [c, img(`birthday/${c.toLowerCase()}.jpg`)]));
const CAKE_PARTS = ['flavor', 'icing', 'decor', 'candle', 'banner'];
const CAKE = {
  background: img('cake/background.png'),
  ...Object.fromEntries(CAKE_PARTS.map((part) => [part, [1, 2, 3].map((i) => img(`cake/${part}${i}.png`))])),
};
const ID_BACKGROUNDS = [
  { key: 'coquette', src: img('id/coquette.png') },
  { key: 'bakery', src: img('id/bakery.png') },
  { key: 'mint', src: img('id/mint.png') },
];

const CHANNELS = [
  {
    key: 'welcome', topic: 'Welcome & goodbye banners',
    intro: 'When someone joins, CafeCocoa paints their avatar and name onto a random character banner. When they leave, it says goodbye.',
    commands: [
      { name: 'member joins', desc: 'Simulate someone joining the server', event: 'join' },
      { name: 'member leaves', desc: 'Simulate someone leaving the server', event: 'leave' },
      { name: 'test_welcome', desc: 'Test the welcome image for the user' },
    ],
  },
  {
    key: 'bakery', topic: 'Bake a cake, layer by layer',
    intro: 'Pick a flavor, icing, decor, candle and banner. Every choice is a transparent layer the bot stacks into one image.',
    commands: [
      { name: 'bake_cake', desc: 'Bake a custom cake by choosing base, icing, decor, candle and banner' },
      { name: 'show_cake', desc: 'Show off the baked cake if one has been baked' },
    ],
  },
  {
    key: 'birthdays', topic: 'Birthday wishes from your favorite character',
    intro: 'Pick a character to invite and set your birthday. On the day, they bring you the cake you baked in #bakery.',
    commands: [
      { name: 'setup_birthday', desc: 'Set up your birthday and favorite character for birthday messages' },
      { name: 'test_birthday', desc: 'Test the birthday message without waiting for your actual birthday' },
    ],
  },
  {
    key: 'id-cards', topic: 'Gamer ID cards',
    intro: 'Register your gamer info and a picture, pick a background, then show your ID card to everyone.',
    commands: [
      { name: 'register', desc: 'Register for ID' },
      { name: 'customize_id', desc: 'Change the background of your ID' },
      { name: 'id', desc: "Showcase the specified user's ID" },
    ],
  },
];

const TYPEABLE = CHANNELS.flatMap((c) => c.commands.filter((x) => !x.event).map((x) => ({ ...x, channel: c.key })));
const EMPTY_LOGS = Object.fromEntries(CHANNELS.map((c) => [c.key, []]));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const pad = (n) => String(n).padStart(2, '0');
const timeNow = () => new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
let uid = 0;

/* ---------- generated images (stacked like Pillow's alpha_composite) ---------- */
function Cake({ sel }) {
  return (
    <div className="dc-stack dc-cake">
      <img src={CAKE.background} alt="" />
      {CAKE_PARTS.filter((p) => sel[p]).map((p) => <img key={p} src={CAKE[p][sel[p] - 1]} alt="" />)}
    </div>
  );
}

/* the visitor's dummy profile picture (Bella), used wherever Discord would show their avatar */
function Avatar({ size }) {
  return <img className="dc-avatar" src={USER_AVATAR} alt="" style={size ? { width: size, height: size } : undefined} />;
}

function WelcomeBanner({ who, name }) {
  return (
    <div className="dc-gen dc-welcome" role="img" aria-label={`Welcome banner with ${who} for ${name}`}>
      <img src={WELCOME[who]} alt="" />
      <span className="dc-welcome-pfp"><Avatar name={name} size="100%" /></span>
      <span className="dc-welcome-name">{name}</span>
    </div>
  );
}

function BirthdayCard({ who, name, cake }) {
  return (
    <div className="dc-gen dc-bday" role="img" aria-label={`Birthday card from ${who}`}>
      <img src={BIRTHDAY[who]} alt="" />
      <div className="dc-bday-cake"><Cake sel={cake || {}} /></div>
      <span className="dc-bday-pfp"><Avatar name={name} size="100%" /></span>
      <span className="dc-bday-name">{name}</span>
    </div>
  );
}

function IdCard({ bg, p }) {
  const rows = [['Game ID', p.gameId], ['Username', p.username], ['Pronouns', p.pronouns], ['DOB', p.dob], ['Server Name', p.server], ['Timezone', p.timezone]];
  return (
    <div className="dc-gen dc-id" role="img" aria-label={`ID card for ${p.username}`}>
      <img src={ID_BACKGROUNDS.find((b) => b.key === bg).src} alt="" />
      <img className="dc-id-photo" src={p.photo} alt="" />
      <div className="dc-id-text">
        <div className="dc-id-game">{p.game || 'No Game Title'}</div>
        {rows.map(([k, v]) => (
          <div key={k} className="dc-id-row"><b>{k}:</b> <span>{v || 'n/a'}</span></div>
        ))}
      </div>
    </div>
  );
}

const Mention = ({ name }) => <span className="dc-mention">@{name}</span>;
const Code = ({ children }) => <code className="dc-code">{children}</code>;

/* ---------- one chat message ---------- */
function Message({ m, name, onPick }) {
  if (m.system) {
    return (
      <div className="dc-msg dc-system">
        <span className="dc-join-arrow" aria-hidden="true">→</span>
        <span><strong>{name}</strong> {m.system}</span>
        <time>Today at {m.time}</time>
      </div>
    );
  }
  return (
    <div className={`dc-msg ${m.eph ? 'eph' : ''}`}>
      {m.cmd && (
        <div className="dc-reply">
          <Avatar name={name} size={16} />
          <strong>{name}</strong> used <span className="dc-cmd">/{m.cmd}</span>
        </div>
      )}
      <div className="dc-msg-row">
        {m.bot ? <img className="dc-avatar" src={BOT_AVATAR} alt="" /> : <Avatar name={name} />}
        <div className="dc-msg-main">
          <div className="dc-msg-head">
            <strong className={m.bot ? 'bot-name' : ''}>{m.bot ? 'CafeCocoa' : name}</strong>
            {m.bot && <span className="dc-app">APP</span>}
            <time>Today at {m.time}</time>
          </div>
          <div className="dc-msg-body">
            {m.body}
            {m.edited && <span className="dc-edited"> (edited)</span>}
          </div>
          {m.choice && !m.done && (
            <>
              <div className={`dc-embeds ${m.choice.wide ? 'wide' : ''}`}>
                {m.choice.options.map((o, i) => (
                  <div key={i} className="dc-embed">
                    <div className="dc-embed-title">{o.label}</div>
                    {o.image}
                  </div>
                ))}
              </div>
              <div className="dc-buttons">
                {m.choice.options.map((o, i) => (
                  <button key={i} className="dc-btn" onClick={() => onPick(m, i)}>{o.button || o.label}</button>
                ))}
              </div>
            </>
          )}
          {m.eph && (
            <div className="dc-eph-note">
              <span aria-hidden="true">👁</span> Only you can see this · <span className="dc-link">Dismiss message</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- the simulator ---------- */
export default function DiscordSim() {
  const [name, setName] = useState('cocoa_guest');
  const [channel, setChannel] = useState('bakery');
  const [logs, setLogs] = useState(EMPTY_LOGS);
  const [typing, setTyping] = useState(null);
  const [unread, setUnread] = useState({});
  const [awaiting, setAwaiting] = useState(null); // { channel, kind: 'text' | 'photo', resolve }
  const [draft, setDraft] = useState('');

  const nameRef = useRef(name);
  nameRef.current = name;
  const channelRef = useRef(channel);
  channelRef.current = channel;
  const data = useRef({ cake: null, birthday: null, profile: null, idBg: 'coquette', joins: 0 });
  const busy = useRef(false);
  const epoch = useRef(0);
  const scroller = useRef(null);
  const fileInput = useRef(null);

  useEffect(() => () => { epoch.current += 1; }, []);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [logs, channel, typing]);

  /* --- message helpers. A reset bumps `epoch`, which quietly cancels running flows. --- */
  const push = useCallback((ch, msg) => {
    const m = { id: ++uid, time: timeNow(), ...msg };
    setLogs((l) => ({ ...l, [ch]: [...l[ch], m] }));
    if (ch !== channelRef.current) setUnread((u) => ({ ...u, [ch]: true }));
    return m.id;
  }, []);

  const edit = useCallback((ch, id, patch) => {
    setLogs((l) => ({ ...l, [ch]: l[ch].map((m) => (m.id === id ? { ...m, ...patch } : m)) }));
  }, []);

  const flow = useCallback((run) => async (...args) => {
    const my = epoch.current;
    const alive = () => epoch.current === my;
    const bot = async (ch, msg, delay = 650) => {
      if (!alive()) throw new Error('reset');
      setTyping(ch);
      await sleep(delay);
      setTyping(null);
      if (!alive()) throw new Error('reset');
      return push(ch, { bot: true, ...msg });
    };
    const choose = (ch, body, options, { cmd, wide } = {}) => new Promise((resolve, reject) => {
      bot(ch, { eph: true, cmd, body, choice: { options, wide }, resolve }).catch(reject);
    });
    const ask = async (ch, body, suggestion, kind = 'text') => {
      await bot(ch, { eph: true, body });
      return new Promise((resolve) => {
        setDraft(suggestion || '');
        setAwaiting({ channel: ch, kind, resolve });
      });
    };
    try {
      await run({ bot, choose, ask, alive }, ...args);
    } catch (e) {
      if (e.message !== 'reset') throw e;
    }
  }, [push]);

  const pick = (m, i) => {
    const ch = Object.keys(logs).find((k) => logs[k].some((x) => x.id === m.id));
    edit(ch, m.id, { done: true, edited: true, body: <>You selected {m.choice.options[i].button || m.choice.options[i].label}.</> });
    m.resolve(i + 1);
  };

  /* ---------- commands (texts mirror bot.py) ---------- */
  const commands = {
    join: flow(async ({ bot }) => {
      const who = CHARACTERS[data.current.joins++ % CHARACTERS.length];
      push('welcome', { system: 'joined the server.' });
      await bot('welcome', { body: <>Welcome to the server, <Mention name={nameRef.current} />!<WelcomeBanner who={who} name={nameRef.current} /></> }, 900);
    }),

    leave: flow(async ({ bot }) => {
      push('welcome', { system: 'left the server.' });
      await bot('welcome', { body: <>Goodbye <Mention name={nameRef.current} />! We will miss you.</> });
      await bot('welcome', { body: <img className="dc-gen dc-goodbye" src={GOODBYE} alt="A sad character waving, with the word Bye" /> }, 400);
    }),

    test_welcome: flow(async ({ bot }) => {
      const who = CHARACTERS[data.current.joins++ % CHARACTERS.length];
      await bot('welcome', { cmd: 'test_welcome', body: <>Welcome to the server, <Mention name={nameRef.current} />!<WelcomeBanner who={who} name={nameRef.current} /></> }, 900);
    }),

    bake_cake: flow(async ({ bot, choose }) => {
      const sel = {};
      const steps = [
        ['flavor', 'Choose your cake flavor:'],
        ['icing', 'Choose your icing:'],
        ['decor', 'Choose the decor:'],
        ['candle', 'Choose the candle:'],
        ['banner', 'Choose the banner:'],
      ];
      for (const [k, [part, question]] of steps.entries()) {
        const options = [1, 2, 3].map((i) => ({
          label: `Option ${i}`,
          image: <div className="dc-thumb"><Cake sel={{ ...sel, [part]: i }} /></div>,
        }));
        sel[part] = await choose('bakery', question, options, { cmd: k === 0 ? 'bake_cake' : undefined });
      }
      data.current.cake = { ...sel };
      await bot('bakery', { body: <><Mention name={nameRef.current} />, your cake is ready!<div className="dc-gen dc-cake-out"><Cake sel={sel} /></div></> }, 1100);
    }),

    show_cake: flow(async ({ bot }) => {
      const cake = data.current.cake;
      if (!cake) {
        await bot('bakery', { cmd: 'show_cake', body: <><Mention name={nameRef.current} />, you haven't baked a cake yet! Use <Code>/bake_cake</Code> to create one.</> });
        return;
      }
      await bot('bakery', { cmd: 'show_cake', body: <><Mention name={nameRef.current} /> is showing off their cake!<div className="dc-gen dc-cake-out"><Cake sel={cake} /></div></> });
    }),

    setup_birthday: flow(async ({ bot, choose, ask }) => {
      const ch = 'birthdays';
      const options = CHARACTERS.map((c) => ({ label: c, image: <img className="dc-thumb-img" src={WELCOME[c]} alt="" /> }));
      const who = CHARACTERS[(await choose(ch, 'Which character do you want to invite on your birthday?', options, { wide: true, cmd: 'setup_birthday' })) - 1];

      const today = new Date();
      let date;
      let reply = await ask(ch, 'When is your birthday? Please enter it in MM/DD/YYYY format.', `${pad(today.getMonth() + 1)}/${pad(today.getDate())}/2000`);
      for (;;) {
        const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(reply.trim());
        const d = m && new Date(+m[3], +m[1] - 1, +m[2]);
        if (!d || d.getMonth() !== +m[1] - 1) {
          reply = await ask(ch, 'Invalid date format. Please enter a valid date in MM/DD/YYYY format.', '');
        } else if (d > today) {
          reply = await ask(ch, 'Your birthday cannot be in the future. Please enter a valid date in MM/DD/YYYY format.', '');
        } else { date = d; break; }
      }

      const guess = -Math.round(today.getTimezoneOffset() / 60);
      let offset = await ask(ch, <>Please enter your UTC offset. For example:<br />- <Code>+0</Code> for UTC.<br />- <Code>-5</Code> for UTC-5.<br />- <Code>+5</Code> for UTC+5.</>, `${guess >= 0 ? '+' : ''}${guess}`);
      for (;;) {
        const n = Number(offset.trim());
        if (!/^[+-]?\d+$/.test(offset.trim())) offset = await ask(ch, <>Invalid format. Please use a number like <Code>+0</Code> or <Code>-5</Code>.</>, '');
        else if (n < -12 || n > 14) offset = await ask(ch, 'Invalid offset. Please enter a value between -12 and +14.', '');
        else { offset = n; break; }
      }

      const shown = `${pad(date.getMonth() + 1)}/${pad(date.getDate())}/${date.getFullYear()}`;
      data.current.birthday = { who, date: shown, isToday: date.getMonth() === today.getMonth() && date.getDate() === today.getDate() };
      await bot(ch, { eph: true, body: `Thank you! ${who} is invited, your birthday is set to ${shown}, and your time zone is set to UTC ${offset >= 0 ? '+' : ''}${offset}.` });

      // the real bot checks right away whether today is the day
      if (data.current.birthday.isToday) await sendBirthday(bot, false);
    }),

    test_birthday: flow(async ({ bot }) => {
      if (!data.current.birthday) {
        await bot('birthdays', { cmd: 'test_birthday', eph: true, body: <><Mention name={nameRef.current} />, it looks like you haven't scheduled your birthday yet! Please use <Code>/setup_birthday</Code> to schedule it.</> });
        return;
      }
      await sendBirthday(bot, true);
    }),

    register: flow(async ({ bot, ask }) => {
      const ch = 'id-cards';
      if (data.current.profile) {
        await bot(ch, { cmd: 'register', eph: true, body: <><Mention name={nameRef.current} />, you already have a profile. If you'd like to delete it, use the <Code>/delete_id</Code> command.</> });
        return;
      }
      await bot(ch, { cmd: 'register', body: <><Mention name={nameRef.current} />, let's register your profile! Please answer the following questions.</> });
      const p = {};
      p.game = await ask(ch, <>What is the name of your favorite <Code>Game</Code>?</>, 'Stardew Valley');
      p.gameId = await ask(ch, <>Please enter your <Code>Game ID:</Code></>, '1234567890');
      p.username = await ask(ch, <>Please enter your <Code>Username:</Code></>, nameRef.current);
      p.pronouns = await ask(ch, <>Please enter your <Code>Pronouns:</Code></>, 'She/Her');
      p.dob = await ask(ch, <>Please enter your <Code>Date of Birth (MM/DD/YYYY):</Code></>, '01/01/2000');
      p.server = await ask(ch, <>Please enter your <Code>Server Name:</Code></>, 'NA');
      p.timezone = await ask(ch, <>Please enter your <Code>Timezone:</Code></>, 'PST');
      p.photo = await ask(ch, <>Please upload an <Code>ID picture (jpg or png)</Code> with a file size limit of 5MB. Auto crops to fit 4:5 aspect ratio.</>, '', 'photo');
      data.current.profile = p;
      await bot(ch, { body: <>Thank you <Mention name={nameRef.current} />, your ID has been created!</> }, 900);
    }),

    customize_id: flow(async ({ bot, choose }) => {
      const ch = 'id-cards';
      if (!data.current.profile) {
        await bot(ch, { cmd: 'customize_id', eph: true, body: <>You need to register first using <Code>/register</Code>.</> });
        return;
      }
      await bot(ch, { cmd: 'customize_id', eph: true, body: <>Let's select a background for your ID!<br /><strong>Note:</strong> It will take some time to load</> });
      const options = ID_BACKGROUNDS.map((b, i) => ({ label: `Option ${i + 1}`, image: <img className="dc-thumb-img" src={b.src} alt="" /> }));
      const idx = await choose(ch, 'Please choose a background for your ID:', options, { wide: true });
      data.current.idBg = ID_BACKGROUNDS[idx - 1].key;
      await bot(ch, { eph: true, body: `Background updated successfully to option ${idx}!` });
    }),

    id: flow(async ({ bot }) => {
      const ch = 'id-cards';
      const p = data.current.profile;
      if (!p) {
        await bot(ch, { cmd: 'id', eph: true, body: <><Mention name={nameRef.current} /> has not set up a profile yet.</> });
        return;
      }
      await bot(ch, { cmd: 'id', eph: true, body: 'Generating the profile...' }, 400);
      await bot(ch, { body: <IdCard bg={data.current.idBg} p={p} /> }, 1200);
    }),
  };

  async function sendBirthday(bot, isTest) {
    const b = data.current.birthday;
    const n = nameRef.current;
    await bot('birthdays', {
      cmd: isTest ? 'test_birthday' : undefined,
      body: (
        <>
          <Mention name={n} />'s birthday is on {b.date}. 🎉 Happy Birthday! {b.who} has baked you a cake! 🎉
          <BirthdayCard who={b.who} name={n} cake={data.current.cake} />
          {!data.current.cake && <span className="dc-hint">(No cake baked yet, so {b.who} brought the plain one. Try <Code>/bake_cake</Code> in #bakery!)</span>}
        </>
      ),
    }, 1100);
  }

  /* ---------- running a command, with the bot's one-command-at-a-time lock ---------- */
  const run = async (cmd) => {
    const ch = channelRef.current;
    if (busy.current) {
      push(ch, { bot: true, body: <><Mention name={nameRef.current} />, you already have an ongoing command. Please wait for it to finish.</> });
      return;
    }
    busy.current = true;
    const my = epoch.current;
    try {
      await commands[cmd.event || cmd.name]();
    } finally {
      if (epoch.current === my) busy.current = false;
    }
  };

  /* typed slash commands: "/bake" runs /bake_cake, like picking Discord's top suggestion */
  const slash = draft.trimStart().startsWith('/') ? draft.trim().slice(1).split(/\s+/)[0].toLowerCase() : null;
  const matches = slash === null ? [] : TYPEABLE.filter((c) => c.name.startsWith(slash));

  const runTyped = (cmd) => {
    setDraft('');
    if (cmd.channel !== channelRef.current) open(cmd.channel);
    run(cmd);
  };

  const submit = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    if (slash !== null) {
      const exact = TYPEABLE.find((c) => c.name === slash);
      if (exact || matches.length) { runTyped(exact || matches[0]); return; }
      setDraft('');
      push(channel, { bot: true, eph: true, body: <><Code>/{slash}</Code> isn't a CafeCocoa command. Try one from the list above.</> });
      return;
    }
    setDraft('');
    push(channel, { body: text });
    if (awaiting && awaiting.kind === 'text' && awaiting.channel === channel) {
      const { resolve } = awaiting;
      setAwaiting(null);
      resolve(text);
    }
  };

  const attach = (src) => {
    if (!awaiting || awaiting.kind !== 'photo') return;
    push(channel, { body: <img className="dc-upload" src={src} alt="Your uploaded ID" /> });
    const { resolve } = awaiting;
    setAwaiting(null);
    resolve(src);
  };

  const onFile = (e) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f || !/^image\/(png|jpe?g)$/.test(f.type)) return;
    attach(URL.createObjectURL(f)); // stays in this browser tab, nothing is uploaded
  };

  const reset = () => {
    epoch.current += 1;
    busy.current = false;
    data.current = { cake: null, birthday: null, profile: null, idBg: 'coquette', joins: 0 };
    setLogs(EMPTY_LOGS);
    setTyping(null);
    setUnread({});
    setAwaiting(null);
    setDraft('');
  };

  function open(key) {
    channelRef.current = key;
    setChannel(key);
    setUnread((u) => ({ ...u, [key]: false }));
  }

  const ch = CHANNELS.find((c) => c.key === channel);
  const waitingHere = awaiting && awaiting.channel === channel;
  const waitingElsewhere = awaiting && awaiting.channel !== channel;

  return (
    <div className="dc" aria-label="Simulated Discord server running the CafeCocoa bot">
      <div className="dc-rail" aria-hidden="true">
        <img src={BOT_AVATAR} alt="" className="dc-server active" />
        <span className="dc-rail-sep" />
        <span className="dc-server ghost">+</span>
      </div>

      <aside className="dc-sidebar">
        <div className="dc-server-name">CafeCocoa Café</div>
        <div className="dc-cat">Text channels</div>
        <ul className="dc-channels">
          {CHANNELS.map((c) => (
            <li key={c.key}>
              <button className={`${c.key === channel ? 'active' : ''} ${unread[c.key] ? 'unread' : ''}`} onClick={() => open(c.key)}>
                <span className="dc-hash">#</span>{c.key}
              </button>
            </li>
          ))}
        </ul>
        <div className="dc-me">
          <Avatar name={name} />
          <label>
            <span>Playing as</span>
            <input value={name} maxLength={20} onChange={(e) => setName(e.target.value.replace(/\s/g, '_') || '')} onBlur={() => !name && setName('cocoa_guest')} aria-label="Your username in the demo" />
          </label>
        </div>
      </aside>

      <section className="dc-main">
        <header className="dc-topbar">
          <span className="dc-hash">#</span><strong>{ch.key}</strong>
          <span className="dc-topic">{ch.topic}</span>
          <button className="dc-reset" onClick={reset} title="Start the demo over">↺ Reset</button>
        </header>

        <div
          className="dc-log"
          ref={scroller}
          aria-live="polite"
          onLoadCapture={(e) => { e.currentTarget.scrollTop = e.currentTarget.scrollHeight; }}
        >
          <div className="dc-welcome-head">
            <span className="dc-big-hash">#</span>
            <h4>Welcome to #{ch.key}!</h4>
            <p>{ch.intro}</p>
          </div>
          {logs[channel].map((m) => <Message key={m.id} m={m} name={name} onPick={pick} />)}
        </div>

        <div className="dc-typing" aria-hidden={typing !== channel}>
          {typing === channel && <><span className="dc-dots"><i /><i /><i /></span> <strong>CafeCocoa</strong> is typing…</>}
        </div>

        <div className="dc-commands" role="group" aria-label="Commands you can try">
          <div className="dc-commands-title">
            {slash !== null
              ? (matches.length ? `Commands matching /${slash}` : `No command called /${slash}`)
              : waitingElsewhere ? `CafeCocoa is waiting for your answer in #${awaiting.channel}` : 'Click or type a command'}
          </div>
          {(slash !== null ? matches : ch.commands).map((c, i) => (
            <button
              key={c.name}
              className={`dc-command ${c.event ? 'event' : ''} ${slash !== null && i === 0 ? 'top' : ''}`}
              onClick={() => (slash !== null ? runTyped(c) : run(c))}
            >
              <span className="dc-command-name">{c.event ? (c.event === 'join' ? '→ ' : '← ') : '/'}{c.name}</span>
              <span className="dc-command-desc">{c.desc}{slash !== null && c.channel !== channel ? ` · #${c.channel}` : ''}</span>
            </button>
          ))}
        </div>

        <form className={`dc-composer ${waitingHere ? 'waiting' : ''}`} onSubmit={submit}>
          <button
            type="button"
            className={`dc-plus ${waitingHere && awaiting.kind === 'photo' ? 'pulse' : ''}`}
            onClick={() => waitingHere && awaiting.kind === 'photo' && fileInput.current?.click()}
            aria-label="Upload a picture"
            disabled={!(waitingHere && awaiting.kind === 'photo')}
          >+</button>
          <input ref={fileInput} type="file" accept="image/png,image/jpeg" hidden onChange={onFile} />
          {waitingHere && awaiting.kind === 'photo' ? (
            <div className="dc-photo-pick">
              <span>Upload your own with + (it never leaves your browser) or</span>
              <button type="button" className="dc-btn small" onClick={() => attach(SAMPLE_PHOTO)}>use the sample picture</button>
            </div>
          ) : (
            <input
              className="dc-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={waitingHere ? 'Type your answer and press Enter' : `Message #${ch.key} · type / for commands`}
              aria-label={`Message #${ch.key}`}
            />
          )}
          {!(waitingHere && awaiting.kind === 'photo') && <button className="dc-send" disabled={!draft.trim()}>Send</button>}
        </form>
      </section>
    </div>
  );
}
