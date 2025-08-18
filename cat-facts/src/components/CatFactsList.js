import { useState, useRef } from "react";
import SettingsPanel from "./SettingsPanel";
import "./CatFactsList.css";

export default function CatFactsList() {
    const [fact, setFact] = useState(null);
    const [facts, setFacts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [accumulatedStyles, setAccumulatedStyles] = useState({
        bgColor: "#ffffff",
        textColor: "#000000",
        fontSize: "16px",
    });

    const abortRef = useRef(null);

    const getFact = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const ctrl = new AbortController();
        abortRef.current = ctrl;

        try {
            const res = await fetch("https://catfact.ninja/fact", {
                signal: ctrl.signal,
            });
            if (!res.ok) throw new Error(`HTTP: ${res.status}`);

            const data = await res.json();

            if (fact) {
                setFacts((prev) => [fact, ...prev]);
            }
            setFact(data.fact); 
        } catch (err) {
            if (err.name !== "AbortError") {
                setError(err.message);
            }
        } finally {
            setLoading(false);
            abortRef.current = null;
        }
    };

    return (
        <div className="cat-facts">
            <h2>Cat Facts</h2>
            <form onSubmit={getFact}>
                <button type="submit" disabled={loading}>
                    {loading ? "Loading..." : "Get New Fact"}
                </button>
            </form>

            {error && <p className="error">Error: {error}</p>}

            {fact && (
                <div className="current-fact">
                    <h3>Current Fact</h3>
                    <div className="fact-card fact-current">
                        <span>Now</span>
                        <p>{fact}</p>
                    </div>
                </div>
            )}

            {facts.length > 0 && (
                <>
                    <div>
                        <h3>Accumulated Facts</h3>
                        <div className="facts-grid">
                            {facts.map((f, i) => (
                                <div
                                    key={i}
                                    className="fact-card"
                                    style={{
                                        backgroundColor: accumulatedStyles.bgColor,
                                        color: accumulatedStyles.textColor,
                                        fontSize: accumulatedStyles.fontSize,
                                    }}
                                >
                                    <span>#{i + 1}</span>
                                    <p>{f}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <SettingsPanel onSave={setAccumulatedStyles} />
                </>
            )}
        </div>
    );
}
