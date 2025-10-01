import React, { useState, useEffect } from 'react';
import SportsCard from './SportsCard';
import VideoPopup from './VideoPopup';
import { sportsData, shuffleArray } from '../sportsData';
import './MatchingGame.css';

const MatchingGame = () => {
    const [leftColumn] = useState(sportsData);
    const [rightColumn, setRightColumn] = useState([]);
    const [selectedLeft, setSelectedLeft] = useState(null);
    const [selectedRight, setSelectedRight] = useState(null);
    const [matchedPairs, setMatchedPairs] = useState([]);
    const [showVideo, setShowVideo] = useState(false);
    const [currentVideoSport, setCurrentVideoSport] = useState(null);
    const [score, setScore] = useState(0);
    const [attempts, setAttempts] = useState(0);
    const [gameComplete, setGameComplete] = useState(false);

    // Initialize right column with shuffled sports
    useEffect(() => {
        setRightColumn(shuffleArray(sportsData));
    }, []);

    // Check if game is complete
    useEffect(() => {
        if (matchedPairs.length === sportsData.length && matchedPairs.length > 0) {
            setGameComplete(true);
        }
    }, [matchedPairs]);

    const handleLeftSelection = (sport) => {
        setSelectedLeft(sport);
        setSelectedRight(null); // Clear right selection when selecting left
    };

    const handleRightSelection = (sport) => {
        if (!selectedLeft) {
            // If no left selection, just select the right card
            setSelectedRight(sport);
            return;
        }

        setSelectedRight(sport);
        setAttempts(attempts + 1);

        // Check if it's a correct match
        if (selectedLeft.id === sport.id) {
            // Correct match!
            setMatchedPairs([...matchedPairs, selectedLeft.id]);
            setScore(score + 1);
            setCurrentVideoSport(selectedLeft);
            setShowVideo(true);
            setSelectedLeft(null);
            setSelectedRight(null);
        } else {
            // Incorrect match - clear selections after a brief delay
            setTimeout(() => {
                setSelectedLeft(null);
                setSelectedRight(null);
            }, 1000);
        }
    };

    const closeVideo = () => {
        setShowVideo(false);
        setCurrentVideoSport(null);
    };

    const resetGame = () => {
        setRightColumn(shuffleArray(sportsData));
        setSelectedLeft(null);
        setSelectedRight(null);
        setMatchedPairs([]);
        setScore(0);
        setAttempts(0);
        setGameComplete(false);
        setShowVideo(false);
        setCurrentVideoSport(null);
    };

    const isMatched = (sportId) => matchedPairs.includes(sportId);

    return (
        <div className="matching-game">
            <div className="game-header">
                <h1>🏆 Sport Matching Game 🏆</h1>
                <p>Match the sport from left column to right column!</p>
                <div className="score-board">
                    <span className="score">Score: {score}/{sportsData.length}</span>
                    <span className="attempts">Attempts: {attempts}</span>
                </div>
            </div>

            {gameComplete && (
                <div className="game-complete">
                    <h2>🎉 Congratulations! 🎉</h2>
                    <p>You matched all sports correctly!</p>
                    <button className="play-again-button" onClick={resetGame}>
                        Play Again! 🔄
                    </button>
                </div>
            )}

            <div className="game-board">
                <div className="column left-column">
                    <h3>Sport</h3>
                    <div className="cards-container">
                        {leftColumn.map((sport) => (
                            <SportsCard
                                key={`left-${sport.id}`}
                                sport={sport}
                                isSelected={selectedLeft?.id === sport.id}
                                isMatched={isMatched(sport.id)}
                                onClick={handleLeftSelection}
                                disabled={isMatched(sport.id)}
                            />
                        ))}
                    </div>
                </div>

                <div className="matching-arrow">
                    <div className="arrow">➡️</div>
                    <p>Match them!</p>
                </div>

                <div className="column right-column">
                    <h3>Find the Match</h3>
                    <div className="cards-container">
                        {rightColumn.map((sport) => (
                            <SportsCard
                                key={`right-${sport.id}`}
                                sport={sport}
                                isSelected={selectedRight?.id === sport.id}
                                isMatched={isMatched(sport.id)}
                                onClick={handleRightSelection}
                                disabled={isMatched(sport.id)}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <VideoPopup
                sport={currentVideoSport}
                isOpen={showVideo}
                onClose={closeVideo}
            />
        </div>
    );
};

export default MatchingGame;