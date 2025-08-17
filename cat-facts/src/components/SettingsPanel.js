import { useState } from "react";
import "./SettingsPanel.css";

export default function SettingsPanel({ onSave }) {
    const [bgColor, setBgColor] = useState("#ffffff");
    const [textColor, setTextColor] = useState("#000000");
    const [fontSize, setFontSize] = useState(16);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({
            bgColor,
            textColor,
            fontSize: fontSize + "px",
        });
    };

    return (
        <form onSubmit={handleSubmit} className="settings-panel">
            <h3 className="settings-title">Customize Accumulated Facts</h3>

            <div className="settings-field">
                <label>Background Color</label>
                <input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                />
            </div>

            <div className="settings-field">
                <label>Text Color</label>
                <input
                    type="color"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                />
            </div>

            <div className="settings-field">
                <label>Font Size (px)</label>
                <input
                    type="number"
                    min="10"
                    max="48"
                    value={fontSize}
                    onChange={(e) => setFontSize(e.target.value)}
                />
            </div>

            <button type="submit" className="settings-btn">Save</button>
        </form>
    );
}
