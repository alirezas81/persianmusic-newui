import { useState } from 'react';
import { Disc3, Home, Instagram, ListMusic, Mic2, Music2, Send, Youtube } from 'lucide-react';
import Logo from './Logo';
import { navItems } from '../data';

export function Footer({ onNavigate, notify }) {
  const [email, setEmail] = useState('');
  const submit = (event) => {
    event.preventDefault();
    window.localStorage.setItem('pm-newsletter', JSON.stringify({ email, subscribedAt: new Date().toISOString() }));
    notify('ایمیل شما برای خبرنامه روی این دستگاه ذخیره شد');
    setEmail('');
  };

  return (
    <footer className="site-footer">
      <div className="container footer__grid">
        <div className="footer__about">
          <Logo />
          <p>خانه‌ای برای موسیقی ایرانی؛ از نغمه‌های اصیل تا صداهای تازه. هر جا که هستید، با موسیقی همراه شوید.</p>
          <div className="footer__socials">
            <button type="button" className="icon-button" onClick={() => notify('صفحهٔ اینستاگرام پرسین موزیک')} aria-label="اینستاگرام"><Instagram size={18} /></button>
            <button type="button" className="icon-button" onClick={() => notify('کانال تلگرام پرسین موزیک')} aria-label="تلگرام"><Send size={18} /></button>
            <button type="button" className="icon-button" onClick={() => notify('کانال یوتیوب پرسین موزیک')} aria-label="یوتیوب"><Youtube size={19} /></button>
          </div>
        </div>

        <div className="footer__links">
          <h3>دسترسی سریع</h3>
          {navItems.slice(1).map((item) => <a key={item.id} href={item.href} onClick={(event) => { event.preventDefault(); onNavigate(item.id); }}>{item.label}</a>)}
        </div>
        <div className="footer__links">
          <h3>پرسین موزیک</h3>
          <button type="button" onClick={() => notify('دربارهٔ پرسین موزیک')}>دربارهٔ ما</button>
          <button type="button" onClick={() => notify('تماس با پشتیبانی')}>تماس با ما</button>
          <button type="button" onClick={() => notify('قوانین و حریم خصوصی')}>قوانین و حریم خصوصی</button>
        </div>

        <form className="footer__newsletter" onSubmit={submit}>
          <h3>از موسیقی جا نمانید</h3>
          <p>تازه‌ترین آلبوم‌ها و پلی‌لیست‌ها را در ایمیل خود دریافت کنید.</p>
          <div>
            <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="ایمیل شما" aria-label="ایمیل برای خبرنامه" />
            <button type="submit" aria-label="عضویت در خبرنامه"><Send size={18} /></button>
          </div>
          <small>فقط موسیقی، بدون اسپم.</small>
        </form>
      </div>
      <div className="container footer__bottom">
        <span>© ۱۴۰۴ پرسین موزیک. همهٔ حقوق محفوظ است.</span>
        <span>ساخته‌شده با <b>♥</b> برای موسیقی ایران</span>
      </div>
    </footer>
  );
}

export function MobileNav({ activeSection, onNavigate }) {
  const items = [
    { id: 'home', label: 'خانه', icon: Home, href: '#home' },
    { id: 'songs', label: 'آهنگ‌ها', icon: Music2, href: '#songs' },
    { id: 'albums', label: 'آلبوم‌ها', icon: Disc3, href: '#albums' },
    { id: 'artists', label: 'هنرمندان', icon: Mic2, href: '#artists' },
    { id: 'playlists', label: 'پلی‌لیست', icon: ListMusic, href: '#playlists' },
  ];
  return (
    <nav className="mobile-bottom-nav glass-panel" aria-label="ناوبری سریع موبایل">
      {items.map(({ id, label, icon: Icon, href }) => (
        <a key={id} href={href} className={activeSection === id ? 'is-active' : ''} onClick={(event) => { event.preventDefault(); onNavigate(id); }}>
          <Icon size={20} /><span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
