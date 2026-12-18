import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import { AlbumCard, ArtistCard, GenreCard, PlaylistCard, SectionHeader, SongCard } from './components/Cards';
import Player from './components/Player';
import { Footer, MobileNav } from './components/Footer';
import AuthModal from './components/AuthModal';
import { albums, artists, genres, playlists, songs } from './data';

const genreTrackIds = {
  traditional: [1, 3, 6, 8],
  pop: [2, 5, 7, 9],
  instrumental: [3, 4, 6, 8],
  classical: [4, 6, 8],
  electronic: [2, 5, 7],
  folk: [1, 8, 9],
  jazz: [3, 4, 10],
  rock: [5, 7, 10],
};

const readStored = (key, fallback) => {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
  const [theme, setTheme] = useState(() => readStored('pm-theme', 'dark'));
  const [currentTrack, setCurrentTrack] = useState(songs[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.72);
  const [liked, setLiked] = useState(() => readStored('pm-liked', []));
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [queueOpen, setQueueOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [activeSection, setActiveSection] = useState('home');
  const [songsExpanded, setSongsExpanded] = useState(false);
  const [albumsExpanded, setAlbumsExpanded] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const toastTimer = useRef(null);
  const previousVolume = useRef(0.72);

  const notify = useCallback((message) => {
    window.clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = window.setTimeout(() => setToast(''), 3400);
  }, []);

  const closeAuth = useCallback(() => setAuthOpen(false), []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#07111b' : '#edf3f5');
    window.localStorage.setItem('pm-theme', JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem('pm-liked', JSON.stringify(liked));
  }, [liked]);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = window.setInterval(() => {
      setProgress((value) => {
        if (value + 1 >= currentTrack.seconds) {
          if (repeat) return 0;
          setIsPlaying(false);
          return currentTrack.seconds;
        }
        return value + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, currentTrack.seconds, repeat]);

  useEffect(() => {
    const sections = ['home', 'songs', 'artists', 'albums', 'playlists', 'genres']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setActiveSection(visible[0].target.id);
    }, { rootMargin: '-15% 0px -65% 0px', threshold: [0, 0.1, 0.4] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const playTrack = useCallback((track) => {
    if (currentTrack.id === track.id) {
      setIsPlaying((value) => !value);
      if (progress >= currentTrack.seconds) setProgress(0);
      return;
    }
    setCurrentTrack(track);
    setProgress(0);
    setIsPlaying(true);
  }, [currentTrack, progress]);

  const selectNext = useCallback(() => {
    setCurrentTrack((track) => {
      let nextIndex;
      if (shuffle && songs.length > 1) {
        do { nextIndex = Math.floor(Math.random() * songs.length); } while (songs[nextIndex].id === track.id);
      } else {
        const index = songs.findIndex((song) => song.id === track.id);
        nextIndex = (index + 1) % songs.length;
      }
      return songs[nextIndex];
    });
    setProgress(0);
    setIsPlaying(true);
  }, [shuffle]);

  const selectPrevious = () => {
    if (progress > 5) {
      setProgress(0);
      return;
    }
    const index = songs.findIndex((song) => song.id === currentTrack.id);
    setCurrentTrack(songs[(index - 1 + songs.length) % songs.length]);
    setProgress(0);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    if (progress >= currentTrack.seconds) setProgress(0);
    setIsPlaying((value) => !value);
  };

  const toggleLike = (track) => {
    const exists = liked.includes(track.id);
    setLiked((items) => (exists ? items.filter((id) => id !== track.id) : [...items, track.id]));
    notify(exists ? `«${track.title}» از علاقه‌مندی‌ها حذف شد` : `«${track.title}» به علاقه‌مندی‌ها اضافه شد`);
  };

  const changeVolume = (value) => {
    setVolume(value);
    if (value > 0) previousVolume.current = value;
  };

  const playAlbum = (album) => {
    const track = songs.find((song) => song.id === album.trackId) ?? songs[0];
    setCurrentTrack(track);
    setProgress(0);
    setIsPlaying(true);
    notify(`پخش آلبوم «${album.title}» شروع شد`);
  };

  const openPlaylist = (playlist) => {
    setCurrentTrack(songs[(playlist.id - 1) % songs.length]);
    setProgress(0);
    setIsPlaying(true);
    setQueueOpen(true);
    notify(`پلی‌لیست «${playlist.title}» باز شد`);
  };

  const navigate = (id) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const selectGenre = (genre) => {
    const next = selectedGenre?.id === genre.id ? null : genre;
    setSelectedGenre(next);
    setSongsExpanded(true);
    notify(next ? `فیلتر «${next.name}» اعمال شد` : 'فیلتر ژانر حذف شد');
    if (next) window.setTimeout(() => navigate('songs'), 80);
  };

  const visibleSongs = useMemo(() => {
    if (!selectedGenre) return songs;
    const ids = genreTrackIds[selectedGenre.id] ?? songs.map((song) => song.id);
    return songs.filter((song) => ids.includes(song.id));
  }, [selectedGenre]);

  return (
    <div className="app-shell" id="home">
      <a className="skip-link" href="#main-content">رفتن به محتوای اصلی</a>
      <div className="ambient" aria-hidden="true"><span /><span /><span /><span /><span /></div>
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((value) => (value === 'dark' ? 'light' : 'dark'))}
        activeSection={activeSection}
        onNavigate={navigate}
        onPlayTrack={playTrack}
        onLogin={() => setAuthOpen(true)}
      />

      <main className="container main-content" id="main-content">
        <Hero onPlayTrack={playTrack} notify={notify} />

        <section className="content-section" id="songs">
          <SectionHeader
            title={selectedGenre ? `آهنگ‌های ${selectedGenre.name}` : 'آهنگ‌های پرمخاطب'}
            subtitle={selectedGenre ? 'منتخب این ژانر، بر اساس سلیقهٔ شما' : 'پرمخاطب‌ترین نغمه‌های این هفته'}
            action={selectedGenre ? 'حذف فیلتر' : songsExpanded ? 'نمایش کمتر' : 'مشاهده همه'}
            onAction={() => selectedGenre ? selectGenre(selectedGenre) : setSongsExpanded((value) => !value)}
          />
          {selectedGenre && <button className="active-filter" type="button" onClick={() => selectGenre(selectedGenre)}>{selectedGenre.name}<X size={14} /></button>}
          <div className={`songs-grid ${songsExpanded ? 'is-expanded' : ''}`}>
            {visibleSongs.map((song) => (
              <SongCard
                key={song.id}
                song={song}
                isCurrent={currentTrack.id === song.id}
                isPlaying={isPlaying}
                isLiked={liked.includes(song.id)}
                onPlay={playTrack}
                onLike={toggleLike}
              />
            ))}
          </div>
        </section>

        <section className="content-section" id="artists">
          <SectionHeader title="هنرمندان محبوب" subtitle="صداهایی که این روزها بیشتر شنیده می‌شوند" />
          <div className="artists-grid">
            {artists.map((artist) => <ArtistCard key={artist.id} artist={artist} notify={notify} />)}
          </div>
        </section>

        <section className="content-section" id="albums">
          <SectionHeader
            title="آلبوم‌های تازه"
            subtitle="تازه‌های منتشرشده در پرسین موزیک"
            action={albumsExpanded ? 'نمایش کمتر' : 'مشاهده همه'}
            onAction={() => setAlbumsExpanded((value) => !value)}
          />
          <div className={`albums-grid ${albumsExpanded ? 'is-expanded' : ''}`}>
            {albums.map((album) => <AlbumCard key={album.id} album={album} onPlay={playAlbum} />)}
          </div>
        </section>

        <section className="content-section" id="playlists">
          <SectionHeader title="پلی‌لیست‌های منتخب" subtitle="برای هر حال‌وهوا، یک همراه موسیقایی" />
          <div className="playlists-grid">
            {playlists.map((playlist) => <PlaylistCard key={playlist.id} playlist={playlist} onOpen={openPlaylist} />)}
          </div>
        </section>

        <section className="content-section" id="genres">
          <SectionHeader title="کاوش در ژانرها" subtitle="جهان موسیقی را به سلیقهٔ خودتان کشف کنید" />
          <div className="genres-grid">
            {genres.map((genre) => <GenreCard key={genre.id} genre={genre} selected={selectedGenre?.id === genre.id} onSelect={selectGenre} />)}
          </div>
        </section>
      </main>

      <Footer onNavigate={navigate} notify={notify} />
      <Player
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onTogglePlay={togglePlay}
        onNext={() => selectNext()}
        onPrevious={selectPrevious}
        progress={progress}
        onSeek={setProgress}
        volume={volume}
        onVolumeChange={changeVolume}
        onMute={() => changeVolume(volume === 0 ? previousVolume.current : 0)}
        isLiked={liked.includes(currentTrack.id)}
        onLike={toggleLike}
        shuffle={shuffle}
        onShuffle={() => { setShuffle((value) => !value); notify(shuffle ? 'پخش تصادفی خاموش شد' : 'پخش تصادفی روشن شد'); }}
        repeat={repeat}
        onRepeat={() => { setRepeat((value) => !value); notify(repeat ? 'تکرار آهنگ خاموش شد' : 'تکرار آهنگ روشن شد'); }}
        queueOpen={queueOpen}
        onQueueToggle={() => setQueueOpen((value) => !value)}
        songs={songs}
        onSelectTrack={playTrack}
      />
      <MobileNav activeSection={activeSection} onNavigate={navigate} />
      <AuthModal open={authOpen} onClose={closeAuth} notify={notify} />
      {toast && <div className="toast glass-panel" role="status"><Check size={17} /><span>{toast}</span></div>}
    </div>
  );
}
