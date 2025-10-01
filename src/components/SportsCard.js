import React from 'react';
import './SportsCard.css';

const SportsCard = ({ sport, isSelected, isMatched, onClick, disabled }) => {
    const handleClick = () => {
        if (!disabled && !isMatched) {
            onClick(sport);
        }
    };

    const cardClassName = `sports-card ${isSelected ? 'selected' : ''} ${isMatched ? 'matched' : ''} ${disabled ? 'disabled' : ''}`;

    return (
        <div className={cardClassName} onClick={handleClick}>
            <div className="sports-card-content">
                <img
                    src={sport.image}
                    alt={sport.alt}
                    className="sports-image"
                    loading="lazy"
                />
            </div>
            {isMatched && (
                <div className="match-indicator">
                    <span className="checkmark">✓</span>
                </div>
            )}
        </div>
    );
};

export default SportsCard;