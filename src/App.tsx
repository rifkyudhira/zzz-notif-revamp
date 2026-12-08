import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { asset, articleDescription, articleExcerpt, posts, type AvatarKind, type Post } from './data';

const ACCEPTED_KEY = 'inter-knot:shark-inquiry:accepted';
const avatarCoordinates: Record<AvatarKind, [number, number]> = {
  orange: [241.053, 160], gray: [401, 215], pink: [295, 215],
  purple: [348, 160], yellow: [454, 160], blue: [401, 160], blue2: [348, 215],
};

function Avatar({ kind, size = 40 }: { kind: AvatarKind; size?: number }) {
  const [x, y] = avatarCoordinates[kind];
  return <span className="avatar-slot" style={{ width: size, height: size }} aria-hidden="true">
    <span className="avatar-mask" style={{ transform: `scale(${size / 40})` }}>
      <img src={asset('8f803.png')} alt="" style={{ left: -x, top: -y }} />
    </span>
  </span>;
}

function Icon({ file, className = '' }: { file: string; className?: string }) {
  return <img className={`icon ${className}`} src={asset(file)} alt="" draggable="false" />;
}

function Author({ post }: { post: Post }) {
  return <div className="author"><Avatar kind={post.avatar} />
    <div className="author-copy"><span>@{post.author}</span><small>{post.location}</small></div>
  </div>;
}

function PostMeta({ post }: { post: Post }) {
  return <div className="post-meta"><span className={`chip ${post.type.toLowerCase()}`}>{post.type}</span>
    <span className="stats">{post.request && <Icon file="be282.svg" />}
      <span className="views"><Icon file="1ecd2.svg" />{post.views}</span>
    </span>
  </div>;
}

function PostCard({ post, filtered, onOpen }: { post: Post; filtered: boolean; onOpen: (trigger: HTMLButtonElement) => void }) {
  return <button className="post-card" style={{ height: post.height }} onClick={event => onOpen(event.currentTarget)} aria-label={`Open ${post.title}`}>
    <img className="post-art" src={asset(post.image)} alt="" draggable="false" />
    <Author post={post} />
    <div className="post-copy"><PostMeta post={post} />
      <span className={`post-title ${post.request ? 'request-title' : ''}`}>{post.title}</span>
      <span className="post-preview">{filtered && post.id === 1 ? 'I’ve seen and capture a photo of a shark thiren with maid costume' : post.preview}</span>
    </div>
  </button>;
}

const tabNames = ['Notifications', 'Schedule', 'Inter-knot Level'] as const;
type TabName = typeof tabNames[number];

function Header({ onBack, notice, activeTab, onTabChange }: { onBack: () => void; notice: (message: string) => void; activeTab: TabName; onTabChange: (tab: TabName) => void }) {
  return <header>
    <button className="back icon-button" onClick={onBack} aria-label="Go back"><Icon file="e4e2e.svg" /></button>
    <button className="profile" onClick={() => notice('Your profile isn’t available yet.')} aria-label="Open Rifky’s profile, level 40">
      <span className="profile-inner"><span className="profile-avatar"><Avatar kind="gray" size={38} /></span>
        <span className="profile-info"><span>Rifky</span><span className="experience"><span className="experience-fill" /><span className="experience-label">1000/10335</span></span></span>
        <span className="level"><strong>40</strong><small>LEVEL</small></span>
      </span>
    </button>
    <nav className="tabs" aria-label="Inter-knot sections">
      {tabNames.map(tab => <button key={tab} className={activeTab === tab ? 'selected' : ''} aria-current={activeTab === tab ? 'page' : undefined} onClick={() => onTabChange(tab)}><span>{tab}</span></button>)}
      <Icon file="e2455.svg" className="tab-alert" />
    </nav>
  </header>;
}

function Rewards() {
  return <div className="rewards" aria-label="Rewards">
    {(['e793d.png', 'a6b77.png', 'ae910.png', 'e793d.png'] as const).map((file, i) =>
      <div className="reward" key={i}><img src={asset(file)} alt={['Polychrome', 'Denny', 'Resource', 'Polychrome'][i]} /><span>x{[600, 2480, 226, 1200][i]}</span></div>,
    )}
  </div>;
}

type Message = { author: string; location: string; text: string; floor: string; avatar: AvatarKind; own?: boolean };
const comments: Message[] = [
  { author: 'Gangnam', location: 'Sixth Street', text: 'I’m also seen that too! The size was undoubtly mesmerizing!', floor: '1F', avatar: 'purple' },
  { author: 'yolandNOS', location: 'Barnt Constructions', text: 'What the hell is that!? Public Security need to do something, we can’t let these frickin things going on right now!', floor: '2F', avatar: 'gray' },
  { author: 'DartToDie', location: 'Barnt Constructions', text: 'Calm my guy @yolandNOS somebody have been checked that monster... If I’m not forget, it was @CunningHares team', floor: '3F', avatar: 'blue' },
  { author: 'yolandNOS', location: 'Barnt Constructions', text: 'Cunning Hares?! Oh god...', floor: '2F', avatar: 'gray' },
];
const ownReply: Message = { author: 'Rifky', location: 'Sixth Street', text: 'I will also check it! Let me see what the hell is that monster is....', floor: '3F', avatar: 'gray', own: true };

function MessageBubble({ message }: { message: Message }) {
  return <div className={`message-row ${message.own ? 'own' : ''}`}>
    {!message.own && <Avatar kind={message.avatar} />}
    <div className="message-bubble"><div className="message-heading"><div><span>@{message.author}</span><small>{message.location}</small></div><span className="floor">{message.floor}</span></div>
      <p>{message.text.split(/(@\w+)/g).map((part, i) => part.startsWith('@') ? <span className="mention" key={i}>{part}</span> : part)}</p>
    </div>
    {message.own && <Avatar kind={message.avatar} />}
  </div>;
}

function Chat({ accepted, onAccept }: { accepted: boolean; onAccept: () => void }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(accepted ? 1 : 0);
  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = accepted ? el.scrollHeight : 0;
    setScrollProgress(accepted ? 1 : 0);
  }, [accepted]);
  return <section className="chat" aria-label="Inquiry comments">
    <div className="chat-scroll" ref={scrollRef} tabIndex={0} aria-label="Scroll comments" onScroll={event => {
      const el = event.currentTarget;
      setScrollProgress(el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight));
    }}>
      <div className="messages">{[...comments, ...(accepted ? [ownReply] : [])].map((message, i) => <MessageBubble key={i} message={message} />)}</div>
    </div>
    <div className="chat-track" aria-hidden="true"><span className="chat-thumb" style={{ top: `${scrollProgress * 85}px` }} /></div>
    {!accepted && <button className="accept" onClick={onAccept}><span className="accept-icon"><Icon file="6bc59.svg" /></span><span>Let’s Check This Out!</span></button>}
  </section>;
}

function Detail({ accepted, onAccept, onClose }: { accepted: boolean; onAccept: () => void; onClose: () => void }) {
  const [expanded, setExpanded] = useState(false);
  const post = posts[0];
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { closeRef.current?.focus({ preventScroll: true }); }, []);
  return <section className="shell detail" aria-label="Monster Shark inquiry">
    <aside className="detail-card"><img className="detail-art" src={asset(post.image)} alt="Shark thiren and members of Public Security on Sixth Street" />
      <Author post={post} /><div className="detail-meta"><PostMeta post={post} /><Rewards /></div>
    </aside>
    <div className={`detail-panel ${expanded ? 'expanded' : ''}`}><div className="article"><div className="article-heading"><h2>{post.title}</h2>
      <button ref={closeRef} className="icon-button close" onClick={onClose} aria-label="Close inquiry"><svg aria-hidden="true" preserveAspectRatio="none" overflow="visible" width="72" height="44" viewBox="0 0 72 44" fill="none">
<g id="Component 2">
<path id="bg" d="M63.6949 7.49558C63.9164 6.74929 63.3573 6 62.5788 6L23.1389 6C14.3023 6 7.13888 13.1634 7.13888 22C7.13888 30.8366 14.3023 38 23.1389 38L53.9404 38C54.3547 38 54.7198 37.7276 54.8377 37.3304L63.6949 7.49558Z" fill="currentColor"/>
<mask id="stroke0_0_181" fill="white">
<path d="M70.368 5.98392C71.1899 2.97025 68.9213 2.69152e-07 65.7975 5.42237e-07L22 4.37114e-06C9.84974 5.43335e-06 -1.04626e-06 9.84974 1.59525e-08 22C1.07816e-06 34.1503 9.84974 44 22 44L54.2039 44C57.626 44 60.6247 41.7096 61.5251 38.4081L70.368 5.98392Z"/>
</mask>
<path className="close-fill" d="M54.2039 44L22 44C9.84974 44 1.07816e-06 34.1503 1.59525e-08 22C-1.04626e-06 9.84974 9.84974 5.43335e-06 22 4.37114e-06L65.7975 5.42237e-07C68.9213 2.69152e-07 71.1899 2.97025 70.368 5.98392L61.5251 38.4081C60.6247 41.7096 57.626 44 54.2039 44Z" strokeWidth="8" stroke="currentColor" mask="url(#stroke0_0_181)"/>
<g id="Group 2">
<path id="Vector 1" d="M28.5 14L44.5 30" strokeWidth="4" stroke="black"/>
<path id="Vector 2" d="M44.5 14L28.5 30" strokeWidth="4" stroke="black"/>
</g>
</g>
</svg></button>
    </div>
      <div className="description"><p><span id="inquiry-description">{expanded ? articleDescription : articleExcerpt}</span> <button className="check-more" aria-expanded={expanded} aria-controls="inquiry-description" onClick={() => setExpanded(value => !value)}>{expanded ? 'Show Less' : 'Check More'}</button></p>
        <p className="target"><span>Target: </span>Help the Pubsec to fight the Monster Shark!</p>
      </div>
      <div className="tags"><span>Exploration</span><span>Sixth Street</span></div>
    </div><Chat accepted={accepted} onAccept={onAccept} /></div>
  </section>;
}

function getInitialAccepted() { try { return localStorage.getItem(ACCEPTED_KEY) === 'true'; } catch { return false; } }

export function App() {
  const [activeTab, setActiveTab] = useState<TabName>('Notifications');
  const [filter, setFilter] = useState(false);
  const [detail, setDetail] = useState(false);
  const [accepted, setAccepted] = useState(getInitialAccepted);
  const [toast, setToast] = useState('');
  const [viewport, setViewport] = useState(() => ({ width: window.innerWidth, height: window.innerHeight }));
  const lastPost = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    const update = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(''), 3200);
    return () => window.clearTimeout(timeout);
  }, [toast]);
  const notice = (message: string) => setToast(message);
  const closeDetail = () => { setDetail(false); requestAnimationFrame(() => lastPost.current?.focus({ preventScroll: true })); };
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') { setDetail(false); setToast(''); requestAnimationFrame(() => lastPost.current?.focus({ preventScroll: true })); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const accept = () => {
    if (accepted) return;
    setAccepted(true);
    try { localStorage.setItem(ACCEPTED_KEY, 'true'); } catch { /* The current session still works without storage. */ }
  };
  const scale = Math.max(0.1, Math.min((viewport.width - 64) / 1246, (viewport.height - 64) / 886, 1));
  const filtered = posts.filter(post => post.request);
  const columns = filter ? filtered.map(post => [post]) : [0, 1, 2, 3].map(i => [posts[i], posts[i + 4]]);
  return <main className="viewport">
    <aside className="contact-note" aria-label="Work collaboration contact">
      <h1>Inter-knot UI Prototype by Rifky</h1>
      <span>For work collaboration, contact Rifky</span>
      <a href="mailto:mrifkyudhira@gmail.com">mrifkyudhira@gmail.com</a>
    </aside>
    <div className="tablet-device" style={{ '--scale': scale } as CSSProperties}>
      <span className="tablet-camera" aria-hidden="true" />
      <div className="tablet-screen">
      <div className="game-canvas">
      <Header onBack={() => detail ? closeDetail() : notice(`You’re viewing ${activeTab}.`)} notice={notice} activeTab={activeTab} onTabChange={tab => { setActiveTab(tab); setDetail(false); setToast(''); }} />
      <section className="shell feed" hidden={detail} aria-label={activeTab}>
        <div className="feed-scroll" tabIndex={0} aria-label="Scroll notifications"><div className="feed-columns">
          {columns.map((column, i) => <div className="feed-column" key={i}>{column.map(post => <PostCard key={post.id} post={post} filtered={filter} onOpen={trigger => {
            if (post.id !== 1) { notice('This notification’s details aren’t available yet.'); return; }
            lastPost.current = trigger; setDetail(true);
          }} />)}</div>)}
        </div></div>
        <label className="filter-box"><span>Help Request Info Only</span><button type="button" className={`switch ${filter ? 'on' : ''}`} role="switch" aria-checked={filter} aria-label="Help Request Info Only" onClick={() => setFilter(value => !value)}><Icon file={filter ? '20d0f.svg' : 'bc271.svg'} /></button></label>
      </section>
      {detail && <Detail accepted={accepted} onAccept={accept} onClose={closeDetail} />}
      <div className={`toast ${toast ? 'visible' : ''}`} role="status" aria-live="polite">{toast}</div>
    </div>
      </div>
    </div>
    {viewport.height > viewport.width && <div className="rotate-hint">Best experienced in landscape</div>}
  </main>;
}
