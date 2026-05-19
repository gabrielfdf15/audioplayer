import React, { useState, useRef, useEffect } from 'react';
import './AudioPlayer.css';
import capaMFDOOM from '../assets/capaMFDOOM.jpeg';
import doomsday from '../assets/audio/doomsday.mp3';

const AudioPlayer = () => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    const onLoaded = () => setDuration(audio.duration);
    const onTime = () => setCurrentTime(audio.currentTime);
    const onEnded = () => setIsPlaying(false);
    audio.addEventListener('loadedmetadata', onLoaded);
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('ended', onEnded);
    return () => {
      audio.removeEventListener('loadedmetadata', onLoaded);
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (isPlaying) { audio.pause(); } else { audio.play(); }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e) => {
    const v = Number(e.target.value);
    audioRef.current.currentTime = v;
    setCurrentTime(v);
  };

  const handleVolume = (e) => {
    const v = Number(e.target.value);
    audioRef.current.volume = v;
    setVolume(v);
  };

  const fmt = (s) => {
    if (!s || isNaN(s)) return '0:00';
    return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  };

  const seekPct = duration ? (currentTime / duration) * 100 : 0;
  const volPct = volume * 100;

  return (
    <div className="player">
      <audio ref={audioRef} src={doomsday} preload="metadata" />

      <img className="cover" src={capaMFDOOM} alt="Capa do álbum" />

      <div className="track-info">
        <p className="track-title">Doomsday</p>
        <p className="track-artist">MF DOOM</p>
      </div>

      <div className="seek-group">
        <input
          type="range"
          className="slider"
          style={{ '--pct': `${seekPct}%` }}
          min={0}
          max={duration || 100}
          step={0.1}
          value={currentTime}
          onChange={handleSeek}
        />
        <div className="time-row">
          <span>{fmt(currentTime)}</span>
          <span>{fmt(duration)}</span>
        </div>
      </div>

      <div className="controls">
        <button className="play-btn" onClick={togglePlay} aria-label="Play/Pause">
          {isPlaying ? '⏸' : '▶'}
        </button>
      </div>

      <div className="vol-group">
        <span>🔉</span>
        <input
          type="range"
          className="slider vol-slider"
          style={{ '--pct': `${volPct}%` }}
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={handleVolume}
        />
        <span className="vol-val">{Math.round(volume * 100)}%</span>
      </div>
    </div>
  );
};

export default AudioPlayer;