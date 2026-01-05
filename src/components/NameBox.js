import React, { useState } from 'react';
import './NameBox.css';

function NameBox({ initialName = 'Your Name' }) {
    const [name, setName] = useState(initialName);
    const [isEditing, setIsEditing] = useState(false);

    const handleClick = () => {
        setIsEditing(true);
    };

    const handleBlur = () => {
        setIsEditing(false);
    };

    const handleChange = (e) => {
        setName(e.target.value);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            setIsEditing(false);
        }
    };

    return (
        <div className="card name-box">
            <div className="name-container" onClick={handleClick}>
                {isEditing ? (
                    <input
                        type="text"
                        value={name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        onKeyDown={handleKeyDown}
                        className="name-input"
                        autoFocus
                    />
                ) : (
                    <div className="name-display">
                        <span className="name-text">{name}</span>
                        <span className="edit-hint">Click to edit</span>
                    </div>
                )}
            </div>
            <div className="name-glow" />
        </div>
    );
}

export default NameBox;
