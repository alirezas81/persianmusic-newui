import { useEffect, useRef, useState } from 'react';
import { LockKeyhole, Mail, X } from 'lucide-react';
import Logo from './Logo';

export default function AuthModal({ open, onClose, notify }) {
  const [email, setEmail] = useState('');
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="auth-modal glass-panel" role="dialog" aria-modal="true" aria-labelledby="auth-title" tabIndex={-1} ref={dialogRef}>
        <button className="icon-button auth-modal__close" type="button" onClick={onClose} aria-label="بستن"><X size={20} /></button>
        <Logo compact />
        <h2 id="auth-title">به پرسین موزیک خوش آمدید</h2>
        <p>وارد شوید تا علاقه‌مندی‌ها و پلی‌لیست‌هایتان همیشه همراهتان باشد.</p>
        <form onSubmit={(event) => { event.preventDefault(); onClose(); notify('نسخهٔ نمایشی: سرویس ورود هنوز متصل نشده است'); }}>
          <label><span>ایمیل</span><div><Mail size={18} /><input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@example.com" dir="ltr" /></div></label>
          <label><span>رمز عبور</span><div><LockKeyhole size={18} /><input type="password" required minLength={6} placeholder="••••••••" dir="ltr" /></div></label>
          <button className="button button--primary" type="submit">ورود به حساب کاربری</button>
        </form>
        <small>حساب کاربری ندارید؟ <button type="button" onClick={() => notify('ثبت‌نام به سرویس احراز هویت متصل نیست')}>همین حالا عضو شوید</button></small>
      </section>
    </div>
  );
}
