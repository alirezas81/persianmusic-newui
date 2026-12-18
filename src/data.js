export const images = {
  hero: '/images/hero-studio.webp',
  nights: '/images/album-persian-nights.webp',
  tar: '/images/album-tar.webp',
  desert: '/images/album-desert.webp',
  setar: '/images/artist-setar.webp',
  vocalist: '/images/artist-vocalist.webp',
};

export const slides = [
  {
    id: 'slide-nights',
    eyebrow: 'منتخب سردبیر · این هفته',
    title: 'شب‌های فارسی،\nبا صدای ساز ایرانی',
    description: 'سفری شنیدنی میان نغمه‌های تازه و خاطره‌انگیز؛ مجموعه‌ای منتخب برای لحظه‌های آرام شما.',
    image: images.hero,
    track: 'شب‌های تهران',
    artist: 'آرشام',
    meta: '۱۲ قطعه  ·  ۴۸ دقیقه',
    tone: 'green',
  },
  {
    id: 'slide-desert',
    eyebrow: 'آلبوم تازه · پخش اختصاصی',
    title: 'آوای کویر،\nدر سکوت شب',
    description: 'نیلوفر در تازه‌ترین اثرش، مرز میان موسیقی سنتی و صدای امروز را با ظرافت جابه‌جا کرده است.',
    image: images.desert,
    track: 'آوای کویر',
    artist: 'نیلوفر',
    meta: '۸ قطعه  ·  ۳۶ دقیقه',
    tone: 'violet',
  },
  {
    id: 'slide-tar',
    eyebrow: 'اجرای زنده · جلسهٔ acoustic',
    title: 'طار و باران؛\nیک گفت‌وگوی بی‌کلام',
    description: 'تماشای اجرای صمیمی کاوه و شنیدن روایت او از ساخت قطعاتی که از باران الهام گرفته‌اند.',
    image: images.tar,
    track: 'باران و تار',
    artist: 'کاوه',
    meta: 'ویدئوی ۱۸ دقیقه‌ای',
    tone: 'cyan',
  },
];

export const songs = [
  { id: 1, title: 'شب‌های تهران', artist: 'آرشام', album: 'شب‌های فارسی', duration: '۴:۱۲', seconds: 252, plays: '۱.۲ میلیون', image: images.nights },
  { id: 2, title: 'آوای کویر', artist: 'نیلوفر', album: 'آوای کویر', duration: '۳:۴۸', seconds: 228, plays: '۸۴۴ هزار', image: images.desert },
  { id: 3, title: 'باران و تار', artist: 'کاوه', album: 'گفت‌وگوی بی‌کلام', duration: '۵:۰۶', seconds: 306, plays: '۶۲۱ هزار', image: images.tar },
  { id: 4, title: 'مهتاب', artist: 'مهراد', album: 'راه ابریشم', duration: '۴:۳۱', seconds: 271, plays: '۵۰۹ هزار', image: images.hero },
  { id: 5, title: 'راه ابریشم', artist: 'سروناز', album: 'راه ابریشم', duration: '۳:۵۹', seconds: 239, plays: '۴۳۸ هزار', image: images.vocalist },
  { id: 6, title: 'سکوت سبز', artist: 'داریوش', album: 'نغمه‌های سبز', duration: '۴:۴۴', seconds: 284, plays: '۳۹۱ هزار', image: images.setar },
  { id: 7, title: 'نغمهٔ بارانی', artist: 'رها', album: 'بعد از باران', duration: '۳:۳۵', seconds: 215, plays: '۳۵۲ هزار', image: images.vocalist },
  { id: 8, title: 'سفر به اصفهان', artist: 'بهراز', album: 'نقش جهان', duration: '۶:۱۸', seconds: 378, plays: '۳۱۰ هزار', image: images.nights },
  { id: 9, title: 'لالایی باد', artist: 'نیلوفر', album: 'آوای کویر', duration: '۴:۰۲', seconds: 242, plays: '۲۸۷ هزار', image: images.desert },
  { id: 10, title: 'آخرین نت', artist: 'آرشام', album: 'شب‌های فارسی', duration: '۴:۲۷', seconds: 267, plays: '۲۴۱ هزار', image: images.tar },
];

export const artists = [
  { id: 1, name: 'آرشام', role: 'نوازنده و آهنگساز', listeners: '۸۴ هزار شنونده', image: images.setar },
  { id: 2, name: 'نیلوفر', role: 'خواننده و آهنگساز', listeners: '۷۲ هزار شنونده', image: images.vocalist },
  { id: 3, name: 'کاوه', role: 'نوازندهٔ تار', listeners: '۵۶ هزار شنونده', image: images.tar },
  { id: 4, name: 'مهراد', role: 'آهنگساز و تنظیم‌کننده', listeners: '۴۸ هزار شنونده', image: images.hero },
  { id: 5, name: 'سروناز', role: 'خواننده', listeners: '۳۹ هزار شنونده', image: images.vocalist },
  { id: 6, name: 'داریوش', role: 'نوازندهٔ سنتور', listeners: '۳۱ هزار شنونده', image: images.setar },
];

export const albums = [
  { id: 1, title: 'شب‌های فارسی', artist: 'آرشام', year: '۱۴۰۴', tracks: '۱۲ قطعه', image: images.nights, trackId: 1 },
  { id: 2, title: 'آوای کویر', artist: 'نیلوفر', year: '۱۴۰۴', tracks: '۸ قطعه', image: images.desert, trackId: 2 },
  { id: 3, title: 'گفت‌وگوی بی‌کلام', artist: 'کاوه', year: '۱۴۰۳', tracks: '۱۰ قطعه', image: images.tar, trackId: 3 },
  { id: 4, title: 'راه ابریشم', artist: 'سروناز', year: '۱۴۰۳', tracks: '۹ قطعه', image: images.vocalist, trackId: 5 },
  { id: 5, title: 'نغمه‌های سبز', artist: 'داریوش', year: '۱۴۰۳', tracks: '۷ قطعه', image: images.setar, trackId: 6 },
  { id: 6, title: 'بعد از باران', artist: 'رها', year: '۱۴۰۲', tracks: '۱۱ قطعه', image: images.hero, trackId: 7 },
  { id: 7, title: 'نقش جهان', artist: 'بهراز', year: '۱۴۰۲', tracks: '۱۰ قطعه', image: images.nights, trackId: 8 },
  { id: 8, title: 'لالایی باد', artist: 'نیلوفر', year: '۱۴۰۲', tracks: '۶ قطعه', image: images.desert, trackId: 9 },
  { id: 9, title: 'آخرین نت', artist: 'آرشام', year: '۱۴۰۱', tracks: '۱۲ قطعه', image: images.tar, trackId: 10 },
  { id: 10, title: 'آوای بارانی', artist: 'رها', year: '۱۴۰۱', tracks: '۹ قطعه', image: images.vocalist, trackId: 7 },
];

export const playlists = [
  { id: 1, title: 'آرامش شبانه', description: 'برای مطالعه و لحظه‌های خلوت', count: '۳۲ آهنگ', image: images.nights, tone: 'green' },
  { id: 2, title: 'سفر در جاده', description: 'ریتم‌هایی برای مسیرهای طولانی', count: '۲۴ آهنگ', image: images.desert, tone: 'violet' },
  { id: 3, title: 'صبح ایرانی', description: 'شروعی روشن با موسیقی ایرانی', count: '۱۸ آهنگ', image: images.hero, tone: 'cyan' },
];

export const genres = [
  { id: 'traditional', name: 'سنتی ایرانی', caption: 'ریشه‌دار و اصیل', icon: 'Music2' },
  { id: 'pop', name: 'پاپ فارسی', caption: 'صدای امروز', icon: 'Mic2' },
  { id: 'instrumental', name: 'بی‌کلام', caption: 'فقط ساز و احساس', icon: 'AudioLines' },
  { id: 'classical', name: 'کلاسیک', caption: 'ارکستر و هارمونی', icon: 'Piano' },
  { id: 'electronic', name: 'الکترونیک', caption: 'صداهای تازه', icon: 'Sparkles' },
  { id: 'folk', name: 'موسیقی محلی', caption: 'از سراسر ایران', icon: 'Globe2' },
  { id: 'jazz', name: 'جاز و بلوز', caption: 'بداهه و ریتم', icon: 'Guitar' },
  { id: 'rock', name: 'راک فارسی', caption: 'انرژی و گیتار', icon: 'Drum' },
];

export const navItems = [
  { id: 'home', label: 'خانه', href: '#home' },
  { id: 'songs', label: 'آهنگ‌ها', href: '#songs' },
  { id: 'albums', label: 'آلبوم‌ها', href: '#albums' },
  { id: 'artists', label: 'هنرمندان', href: '#artists' },
  { id: 'playlists', label: 'پلی‌لیست‌ها', href: '#playlists' },
];

export const formatTime = (value) => {
  const safe = Math.max(0, Math.floor(value));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`.replace(/\d/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[digit]);
};

export const toFa = (value) => String(value).replace(/\d/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[digit]);
