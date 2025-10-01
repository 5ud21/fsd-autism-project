import React from 'react';
import './VideoPopup.css';

const VideoPopup = ({ sport, isOpen, onClose }) => {
    if (!isOpen || !sport) return null;

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div className="video-popup-overlay" onClick={handleOverlayClick}>
            <div className="video-popup-content">
                <div className="video-popup-header">
                    <h2>Great Job! 🎉</h2>
                    <p>You matched <strong>{sport.name}</strong> correctly!</p>
                    <p>Watch how <strong>{sport.name}</strong> is played:</p>
                    <button className="close-button" onClick={onClose}>
                        ✕
                    </button>
                </div>
                <div className="video-container">
                    <iframe
                        width="560"
                        height="315"
                        src={sport.video}
                        title={`${sport.name} video`}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

export default VideoPopup;