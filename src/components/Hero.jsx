import React, { useState, useEffect } from 'react';
import { heroVideos } from '../data/videos';

const Hero = () => {
  const [videoSrc, setVideoSrc] = useState('');
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    const randomVideo = heroVideos[Math.floor(Math.random() * heroVideos.length)];
    setVideoSrc(randomVideo);
  }, []);

  return (
    <div className="hero-container">
      {!isVideoLoaded && (
        <div className="hero-loader">
          <div className="spinner"></div>
        </div>
      )}
      {videoSrc && (
        <>
          {/* Background Layer: Blurred (Desktop only via CSS) */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className={`hero-bg-video ${isVideoLoaded ? 'loaded' : ''}`}
            onLoadedData={() => setIsVideoLoaded(true)}
          >
            <source src={videoSrc} type="video/mp4" />
            <source src={videoSrc} type="video/quicktime" />
          </video>

          {/* Foreground Layer */}
          <div className="hero-fg-wrapper">
            <video
              autoPlay
              loop
              muted
              playsInline
              className={`hero-fg-video ${isVideoLoaded ? 'loaded' : ''}`}
              onLoadedData={() => setIsVideoLoaded(true)}
            >
              <source src={videoSrc} type="video/mp4" />
              <source src={videoSrc} type="video/quicktime" />
            </video>
          </div>
        </>
      )}

      <div className="hero-content">
        <h1 className="fade-in-up">Amexo Kofe</h1>
        <p className="fade-in-up delay-200">
          Escape to the Untouched
        </p>
        <button
          className="btn-primary fade-in-up delay-500"
          style={{ marginTop: '2rem' }}
          onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
        >
          Discover
        </button>
      </div>

      <div
        className="scroll-indicator fade-in-up delay-500"
        onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
      >
        ↓
      </div>
    </div>
  );
};

export default Hero;
