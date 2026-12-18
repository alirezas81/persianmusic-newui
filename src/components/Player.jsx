import {
  Heart,
  ListMusic,
  Pause,
  Play,
  Repeat2,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume1,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { formatTime, toFa } from '../data';

export default function Player({
  currentTrack,
  isPlaying,
  onTogglePlay,
  onNext,
  onPrevious,
  progress,
  onSeek,
  volume,
  onVolumeChange,
  onMute,
  isLiked,
  onLike,
  shuffle,
  onShuffle,
  repeat,
  onRepeat,
  queueOpen,
  onQueueToggle,
  songs,
  onSelectTrack,
}) {
  if (!currentTrack) return null;
  const VolumeIcon = volume === 0 ? VolumeX : volume < 0.55 ? Volume1 : Volume2;

  return (
    <>
      {queueOpen && (
        <aside className="queue-panel glass-panel" aria-label="فهرست پخش">
          <div className="queue-panel__header">
            <div><ListMusic size={19} /><strong>فهرست پخش</strong><span>{songs.length} آهنگ</span></div>
            <button className="icon-button" type="button" onClick={onQueueToggle} aria-label="بستن فهرست پخش"><X size={18} /></button>
          </div>
          <div className="queue-panel__list">
            {songs.map((song, index) => (
              <button
                type="button"
                key={song.id}
                className={`queue-item ${currentTrack.id === song.id ? 'is-current' : ''}`}
                onClick={() => onSelectTrack(song)}
              >
                <span className="queue-item__number">{currentTrack.id === song.id && isPlaying ? <span className="equalizer"><i /><i /><i /></span> : toFa(String(index + 1).padStart(2, '0'))}</span>
                <img src={song.image} alt="" />
                <span><strong>{song.title}</strong><small>{song.artist}</small></span>
                <time>{song.duration}</time>
              </button>
            ))}
          </div>
        </aside>
      )}

      <div className="player-wrap">
        <section className="player glass-panel" aria-label="پخش‌کننده موسیقی">
          <div className="player__track">
            <div className="player__cover">
              <img src={currentTrack.image} alt={`جلد ${currentTrack.title}`} />
              {isPlaying && <span className="equalizer"><i /><i /><i /></span>}
            </div>
            <div className="player__track-copy">
              <strong>{currentTrack.title}</strong>
              <span>{currentTrack.artist}</span>
            </div>
            <button className={`player__like ${isLiked ? 'is-liked' : ''}`} type="button" onClick={() => onLike(currentTrack)} aria-label="علاقه‌مندی">
              <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="player__center">
            <div className="player__controls">
              <button className={`player__small-control ${shuffle ? 'is-active' : ''}`} type="button" onClick={onShuffle} aria-label="پخش تصادفی" aria-pressed={shuffle}><Shuffle size={17} /></button>
              <button className="icon-button player__skip" type="button" onClick={onPrevious} aria-label="آهنگ قبلی"><SkipBack size={20} fill="currentColor" /></button>
              <button className="player__play" type="button" onClick={onTogglePlay} aria-label={isPlaying ? 'توقف' : 'پخش'}>
                {isPlaying ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" />}
              </button>
              <button className="icon-button player__skip" type="button" onClick={onNext} aria-label="آهنگ بعدی"><SkipForward size={20} fill="currentColor" /></button>
              <button className={`player__small-control ${repeat ? 'is-active' : ''}`} type="button" onClick={onRepeat} aria-label="تکرار آهنگ" aria-pressed={repeat}><Repeat2 size={17} /></button>
            </div>
            <div className="player__progress">
              <span>{formatTime(progress)}</span>
              <input
                type="range"
                min="0"
                max={currentTrack.seconds}
                step="1"
                value={Math.min(progress, currentTrack.seconds)}
                onChange={(event) => onSeek(Number(event.target.value))}
                style={{ '--range-progress': `${(Math.min(progress, currentTrack.seconds) / currentTrack.seconds) * 100}%` }}
                aria-label="موقعیت پخش"
              />
              <span>{formatTime(currentTrack.seconds)}</span>
            </div>
          </div>

          <div className="player__extras">
            <button className={`icon-button ${queueOpen ? 'is-active' : ''}`} type="button" onClick={onQueueToggle} aria-label="فهرست پخش" aria-expanded={queueOpen}><ListMusic size={19} /></button>
            <button className="icon-button" type="button" onClick={onMute} aria-label={volume === 0 ? 'وصل صدا' : 'قطع صدا'}><VolumeIcon size={19} /></button>
            <input
              className="player__volume"
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(event) => onVolumeChange(Number(event.target.value))}
              style={{ '--range-progress': `${volume * 100}%` }}
              aria-label="بلندی صدا"
            />
          </div>
        </section>
      </div>
    </>
  );
}
