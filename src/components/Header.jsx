import { useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  Disc3,
  Menu,
  Mic2,
  Moon,
  Play,
  Search,
  Sun,
  UserRound,
  X,
} from 'lucide-react';
import Logo from './Logo';
import { albums, artists, navItems, songs } from '../data';

export default function Header({ theme, onToggleTheme, activeSection, onNavigate, onPlayTrack, onLogin }) {
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const searchRef = useRef(null);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return { songs: [], artists: [], albums: [] };
    const matches = (value) => value.toLowerCase().includes(term);
    return {
      songs: songs.filter((song) => matches(song.title) || matches(song.artist)).slice(0, 4),
      artists: artists.filter((artist) => matches(artist.name) || matches(artist.role)).slice(0, 2),
      albums: albums.filter((album) => matches(album.title) || matches(album.artist)).slice(0, 2),
    };
  }, [query]);

  const hasResults = results.songs.length + results.artists.length + results.albums.length > 0;
  const closeSearch = () => {
    setSearchOpen(false);
    setMobileSearch(false);
  };

  const playResult = (song) => {
    onPlayTrack(song);
    setQuery('');
    closeSearch();
  };

  const goToResult = (section) => {
    onNavigate(section);
    setQuery('');
    closeSearch();
    setMenuOpen(false);
  };

  const navigate = (item) => {
    onNavigate(item.id);
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container header__inner">
        <Logo />

        <nav className="desktop-nav" aria-label="ناوبری اصلی">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={activeSection === item.id ? 'is-active' : ''}
              onClick={(event) => { event.preventDefault(); navigate(item); }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <div
            className={`search ${mobileSearch ? 'search--mobile-open' : ''}`}
            ref={searchRef}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setSearchOpen(false);
            }}
            onKeyDown={(event) => {
              if (event.key === 'Escape') closeSearch();
            }}
          >
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              value={query}
              placeholder="جست‌وجوی آهنگ، هنرمند..."
              aria-label="جست‌وجو در پرسین موزیک"
              onChange={(event) => {
                setQuery(event.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
            />
            {query && (
              <button className="search__clear" type="button" onClick={() => setQuery('')} aria-label="پاک کردن جست‌وجو">
                <X size={15} />
              </button>
            )}

            {searchOpen && query.trim() && (
              <div className="search-results glass-panel">
                {!hasResults && <p className="search-results__empty">نتیجه‌ای برای «{query}» پیدا نشد.</p>}
                {results.songs.length > 0 && (
                  <div className="search-results__group">
                    <span className="search-results__label">آهنگ‌ها</span>
                    {results.songs.map((song) => (
                      <button key={song.id} type="button" className="search-result" onClick={() => playResult(song)}>
                        <img src={song.image} alt="" />
                        <span><strong>{song.title}</strong><small>{song.artist}</small></span>
                        <Play size={15} fill="currentColor" />
                      </button>
                    ))}
                  </div>
                )}
                {results.artists.length > 0 && (
                  <div className="search-results__group">
                    <span className="search-results__label">هنرمندان</span>
                    {results.artists.map((artist) => (
                      <button key={artist.id} type="button" className="search-result" onClick={() => goToResult('artists')}>
                        <img className="is-round" src={artist.image} alt="" />
                        <span><strong>{artist.name}</strong><small>{artist.role}</small></span>
                        <Mic2 size={15} />
                      </button>
                    ))}
                  </div>
                )}
                {results.albums.length > 0 && (
                  <div className="search-results__group">
                    <span className="search-results__label">آلبوم‌ها</span>
                    {results.albums.map((album) => (
                      <button key={album.id} type="button" className="search-result" onClick={() => goToResult('albums')}>
                        <img src={album.image} alt="" />
                        <span><strong>{album.title}</strong><small>{album.artist}</small></span>
                        <Disc3 size={15} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <button className="icon-button mobile-search-toggle" type="button" onClick={() => setMobileSearch((value) => !value)} aria-label="باز کردن جست‌وجو">
            <Search size={19} />
          </button>
          <button className="icon-button theme-toggle" type="button" onClick={onToggleTheme} aria-label={theme === 'dark' ? 'فعال کردن تم روشن' : 'فعال کردن تم تیره'}>
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <button className="login-button" type="button" onClick={onLogin}>
            <UserRound size={17} />
            <span>ورود</span>
          </button>
          <button className="icon-button menu-toggle" type="button" onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen} aria-label="منو">
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-nav container glass-panel" aria-label="ناوبری موبایل">
          {navItems.map((item) => (
            <a key={item.id} href={item.href} className={activeSection === item.id ? 'is-active' : ''} onClick={(event) => { event.preventDefault(); navigate(item); }}>
              <span>{item.label}</span><ChevronLeft size={17} />
            </a>
          ))}
          <button className="mobile-nav__theme" type="button" onClick={onToggleTheme}>
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            <span>{theme === 'dark' ? 'فعال کردن تم روشن' : 'فعال کردن تم تیره'}</span>
          </button>
        </nav>
      )}
    </header>
  );
}
