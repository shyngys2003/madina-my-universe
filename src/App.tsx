import { useEffect, useState } from 'react';

const stars = Array.from({ length: 95 }, (_, i) => ({
  left: `${(i * 37 + 13) % 100}%`,
  top: `${(i * 61 + 7) % 100}%`,
  delay: `${(i % 9) * -0.7}s`,
  size: i % 13 === 0 ? 3 : i % 4 === 0 ? 2 : 1,
}));

export default function App() {
  const [opened, setOpened] = useState(false);
  const [typed, setTyped] = useState('');
  const message = 'You are my favorite universe.';

  useEffect(() => {
    if (!opened) return;
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTyped(message.slice(0, index));
      if (index >= message.length) window.clearInterval(timer);
    }, 65);
    return () => window.clearInterval(timer);
  }, [opened]);

  return (
    <main className="intro-scene">
      <div className="nebula nebula-one" />
      <div className="nebula nebula-two" />
      <div className="starfield" aria-hidden="true">
        {stars.map((star, i) => <span key={i} className="star" style={{ left: star.left, top: star.top, animationDelay: star.delay, width: star.size, height: star.size }} />)}
      </div>
      <div className="orbit orbit-one" /><div className="orbit orbit-two" />
      <section className={`hero ${opened ? 'hero-opened' : ''}`}>
        <div className="eyebrow"><span /> A UNIVERSE MADE FOR YOU <span /></div>
        <div className="moon" aria-hidden="true"><div className="moon-glow" /></div>
        <p className="pretitle">TO MY DEAREST</p>
        <h1>MADINA</h1>
        <p className="subtitle">{opened ? typed : 'You are my favorite universe.'}<span className="cursor">{opened && typed.length < message.length ? '|' : ''}</span></p>
        {!opened ? (
          <button className="open-button" onClick={() => setOpened(true)}>
            <span>Открыть мою вселенную</span><span className="button-arrow">↗</span>
          </button>
        ) : (
          <div className="welcome-note">В бесконечности космоса есть только одна вселенная,<br className="desktop-break" /> в которую мне хочется возвращаться снова и снова. <span>♡</span></div>
        )}
        <div className="bottom-caption">MADE OF STARDUST <span>✦</span> MADE WITH LOVE</div>
      </section>
      <div className="corner-mark">M<span>✦</span></div>
    </main>
  );
}
