import { useEffect, useState } from 'react';
import { Bookmark, Check, ChevronLeft, ChevronRight, Play, Sparkles } from 'lucide-react';
import { slides, songs, toFa } from '../data';

export default function Hero({ onPlayTrack, notify }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [saved, setSaved] = useState([]);
  const slide = slides[current];

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => {
      setCurrent((value) => (value + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const goTo = (index) => setCurrent((index + slides.length) % slides.length);
  const isSaved = saved.includes(slide.id);

  const toggleSaved = () => {
    setSaved((items) => (isSaved ? items.filter((id) => id !== slide.id) : [...items, slide.id]));
    notify(isSaved ? 'از فهرست منتخب‌ها حذف شد' : 'به فهرست منتخب‌های شما اضافه شد');
  };

  const playSlide = () => {
    const track = songs.find((song) => song.title === slide.track) ?? songs[0];
    onPlayTrack(track);
  };

  return (
    <section
      className={`hero hero--${slide.tone}`}
      aria-label="پیشنهادهای ویژه"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="hero__slide" key={slide.id}>
        <img className="hero__background" src={slide.image} alt="" fetchPriority="high" />
        <div className="hero__shade" />
        <div className="hero__pattern" aria-hidden="true" />
        <div className="hero__content">
          <div className="hero__eyebrow"><Sparkles size={15} /><span>{slide.eyebrow}</span></div>
          <h1>{slide.title.split('\n').map((line) => <span key={line}>{line}</span>)}</h1>
          <p>{slide.description}</p>
          <div className="hero__actions">
            <button className="button button--primary" type="button" onClick={playSlide}>
              <Play size={18} fill="currentColor" />
              <span>شروع گوش دادن</span>
            </button>
            <button className={`button button--glass ${isSaved ? 'is-saved' : ''}`} type="button" onClick={toggleSaved}>
              {isSaved ? <Check size={18} /> : <Bookmark size={18} />}
              <span>{isSaved ? 'ذخیره شد' : 'ذخیره در منتخب‌ها'}</span>
            </button>
          </div>
          <div className="hero__meta">
            <span className="hero__meta-icon"><Play size={13} fill="currentColor" /></span>
            <strong>{slide.track}</strong>
            <span>با صدای {slide.artist}</span>
            <i />
            <span>{slide.meta}</span>
          </div>
        </div>
      </div>

      <div className="hero__footer">
        <div className="hero__dots" role="tablist" aria-label="انتخاب اسلاید">
          {slides.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={current === index}
              aria-label={`اسلاید ${toFa(index + 1)}`}
              className={current === index ? 'is-active' : ''}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
        <div className="hero__pagination">
          <span>{toFa(current + 1)} <i>/</i> {toFa(slides.length)}</span>
          <div>
            <button type="button" className="icon-button" onClick={() => goTo(current - 1)} aria-label="اسلاید قبلی"><ChevronRight size={19} /></button>
            <button type="button" className="icon-button" onClick={() => goTo(current + 1)} aria-label="اسلاید بعدی"><ChevronLeft size={19} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
