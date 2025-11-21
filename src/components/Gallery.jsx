import React, { useState, useEffect, useRef } from 'react';
import { galleryVideos } from '../data/videos';

const Gallery = () => {
    const [items, setItems] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedVideo, setSelectedVideo] = useState(null);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const videoRefs = useRef([]);
    const autoPlayRef = useRef(null);

    const [loadedVideos, setLoadedVideos] = useState({});

    useEffect(() => {
        // Shuffle and use all videos
        const shuffled = [...galleryVideos].sort(() => 0.5 - Math.random());
        setItems(shuffled.map(src => ({ type: 'video', src })));
    }, []);

    // Auto-play functionality
    useEffect(() => {
        if (isAutoPlaying && items.length > 0) {
            autoPlayRef.current = setInterval(() => {
                setCurrentIndex((prev) => (prev + 1) % items.length);
            }, 4000); // Change slide every 4 seconds
        }

        return () => {
            if (autoPlayRef.current) {
                clearInterval(autoPlayRef.current);
            }
        };
    }, [isAutoPlaying, items.length]);

    const handleVideoLoad = (index) => {
        setLoadedVideos(prev => ({ ...prev, [index]: true }));
    };

    const goToNext = () => {
        setCurrentIndex((prev) => (prev + 1) % items.length);
        setIsAutoPlaying(false);
    };

    const goToPrevious = () => {
        setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
        setIsAutoPlaying(false);
    };

    // Keyboard navigation
    useEffect(() => {
        const handleKeyPress = (e) => {
            if (e.key === 'ArrowLeft') goToPrevious();
            if (e.key === 'ArrowRight') goToNext();
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [items.length]);

    if (items.length === 0) return null;

    return (
        <section id="gallery" className="section gallery-section">
            <div className="container">
                <h2 style={{ textAlign: 'center', marginBottom: '1rem' }} className="fade-in-up">
                    Glimpses of Paradise
                </h2>
                <p style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '0.95rem', opacity: 0.8 }}>
                    Click to explore • Use arrows to navigate
                </p>

                <div className="carousel-container">
                    {/* Main Carousel */}
                    <div className="carousel-track">
                        {items.map((item, index) => (
                            <div
                                key={index}
                                className={`carousel-slide ${index === currentIndex ? 'active' : ''} ${index === currentIndex - 1 || (currentIndex === 0 && index === items.length - 1)
                                    ? 'prev'
                                    : ''
                                    } ${index === currentIndex + 1 || (currentIndex === items.length - 1 && index === 0)
                                        ? 'next'
                                        : ''
                                    }`}
                                onClick={() => setSelectedVideo(item.src)}
                            >
                                <div className="carousel-slide-inner">
                                    {!loadedVideos[index] && (
                                        <div className="hero-loader" style={{ borderRadius: '1rem' }}>
                                            <div className="spinner" style={{ width: '30px', height: '30px', borderWidth: '2px' }}></div>
                                        </div>
                                    )}
                                    <video
                                        ref={(el) => (videoRefs.current[index] = el)}
                                        muted
                                        loop
                                        playsInline
                                        preload="metadata"
                                        autoPlay={index === currentIndex}
                                        className={`carousel-video ${loadedVideos[index] ? 'loaded' : ''}`}
                                        onLoadedData={() => handleVideoLoad(index)}
                                    >
                                        <source src={item.src} type="video/mp4" />
                                        <source src={item.src} type="video/quicktime" />
                                    </video>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Navigation Arrows */}
                    <button className="carousel-arrow carousel-arrow-left" onClick={goToPrevious}>
                        ‹
                    </button>
                    <button className="carousel-arrow carousel-arrow-right" onClick={goToNext}>
                        ›
                    </button>
                </div>
            </div>

            {/* Fullscreen Lightbox Modal */}
            {selectedVideo && (
                <div className="lightbox-overlay" onClick={() => setSelectedVideo(null)}>
                    <button
                        className="lightbox-close-btn"
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedVideo(null);
                        }}
                    >
                        ✕
                    </button>
                    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <video src={selectedVideo} autoPlay muted loop className="lightbox-video" />
                    </div>
                </div>
            )}
        </section>
    );
};

export default Gallery;
