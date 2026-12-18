import { useState } from 'react';
import {
  ArrowLeft,
  AudioLines,
  Check,
  Clock3,
  Drum,
  Globe2,
  Guitar,
  Headphones,
  Heart,
  Mic2,
  Music2,
  Pause,
  Piano,
  Play,
  Plus,
  Sparkles,
  UserPlus,
} from 'lucide-react';

const genreIcons = { AudioLines, Drum, Globe2, Guitar, Mic2, Music2, Piano, Sparkles };

export function SectionHeader({ title, subtitle, action, onAction }) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action && (
        <button type="button" className="section-heading__action" onClick={onAction}>
          <span>{action}</span><ArrowLeft size={17} />
        </button>
      )}
    </div>
  );
}

export function SongCard({ song, isCurrent, isPlaying, isLiked, onPlay, onLike }) {
  return (
    <article className={`song-card glass-card ${isCurrent ? 'is-current' : ''}`}>
      <div className="song-card__cover">
        <img src={song.image} alt={`جلد آهنگ ${song.title}`} loading="lazy" />
        <div className="song-card__cover-shade" />
        <button className={`song-card__like ${isLiked ? 'is-liked' : ''}`} type="button" onClick={() => onLike(song)} aria-label={isLiked ? `حذف ${song.title} از علاقه‌مندی‌ها` : `افزودن ${song.title} به علاقه‌مندی‌ها`}>
          <Heart size={17} fill={isLiked ? 'currentColor' : 'none'} />
        </button>
        <button className="play-fab" type="button" onClick={() => onPlay(song)} aria-label={isCurrent && isPlaying ? `توقف ${song.title}` : `پخش ${song.title}`}>
          {isCurrent && isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
        </button>
        {isCurrent && isPlaying && <span className="equalizer" aria-label="در حال پخش"><i /><i /><i /></span>}
      </div>
      <div className="song-card__body">
        <button className="song-card__title" type="button" onClick={() => onPlay(song)}>{song.title}</button>
        <p>{song.artist}</p>
        <div className="song-card__details">
          <span><Headphones size={13} />{song.plays}</span>
          <span><Clock3 size={13} />{song.duration}</span>
        </div>
      </div>
    </article>
  );
}

export function ArtistCard({ artist, notify }) {
  const [following, setFollowing] = useState(false);
  const toggleFollow = () => {
    setFollowing((value) => !value);
    notify(following ? `${artist.name} از دنبال‌شده‌ها حذف شد` : `${artist.name} را دنبال می‌کنید`);
  };

  return (
    <article className="artist-card">
      <div className="artist-card__image">
        <img src={artist.image} alt={artist.name} loading="lazy" />
        <span className="artist-card__ring" />
      </div>
      <h3>{artist.name}</h3>
      <p>{artist.role}</p>
      <button type="button" className={following ? 'artist-card__follow is-following' : 'artist-card__follow'} onClick={toggleFollow}>
        {following ? <Check size={14} /> : <UserPlus size={14} />}
        {following ? 'دنبال می‌کنید' : 'دنبال کردن'}
      </button>
    </article>
  );
}

export function AlbumCard({ album, onPlay }) {
  return (
    <article className="album-card glass-card">
      <div className="album-card__cover">
        <img src={album.image} alt={`جلد آلبوم ${album.title}`} loading="lazy" />
        <div className="album-card__overlay" />
        <button className="play-fab" type="button" onClick={() => onPlay(album)} aria-label={`پخش آلبوم ${album.title}`}><Play size={20} fill="currentColor" /></button>
        <span className="album-card__year">{album.year}</span>
      </div>
      <div className="album-card__body">
        <h3>{album.title}</h3>
        <p>{album.artist}</p>
        <span>{album.tracks}</span>
      </div>
    </article>
  );
}

export function PlaylistCard({ playlist, onOpen }) {
  return (
    <button className={`playlist-card playlist-card--${playlist.tone}`} type="button" onClick={() => onOpen(playlist)}>
      <img src={playlist.image} alt="" loading="lazy" />
      <span className="playlist-card__shade" />
      <span className="playlist-card__content">
        <small>پلی‌لیست منتخب</small>
        <strong>{playlist.title}</strong>
        <span>{playlist.description}</span>
        <em>{playlist.count}</em>
      </span>
      <span className="playlist-card__arrow"><ArrowLeft size={20} /></span>
    </button>
  );
}

export function GenreCard({ genre, selected, onSelect }) {
  const Icon = genreIcons[genre.icon] ?? Music2;
  return (
    <button className={`genre-card glass-card ${selected ? 'is-selected' : ''}`} type="button" onClick={() => onSelect(genre)} aria-pressed={selected}>
      <span className="genre-card__icon"><Icon size={22} /></span>
      <span><strong>{genre.name}</strong><small>{genre.caption}</small></span>
      <Plus size={16} className="genre-card__plus" />
    </button>
  );
}
