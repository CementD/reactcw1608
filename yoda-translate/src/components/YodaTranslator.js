import { useState, useRef } from "react";
import "./YodaTranslator.css"

export default function YodaTranslator() {
    const [input, setInput] = useState("");
    const [yodaTrans, setYodaTrans] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const abortRef = useRef(null);

    const translate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const ctrl = new AbortController();
        abortRef.current = ctrl;

        try {
            const res = await fetch(`https://api.funtranslations.com/translate/yoda.json?text=${encodeURIComponent(input)}`, {
                signal: ctrl.signal,
            });
            if (!res.ok) throw new Error(`HTTP: ${res.status}`);

            const data = await res.json();
            setYodaTrans(data.contents.translated);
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
        <div className="yoda-app">
            <div className="yoda-header">
                <img src="/yoda.png" alt="Yoda" />
                <h2>Yoda Translator</h2>
            </div>
            <form onSubmit={translate} className="yoda-form">
                <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Enter phrase in English..."    
                />
                <button type="submit" disabled={loading}>
                    {loading ? "Translating..." : "Translate"}
                </button>
            </form>

            {error && <p className="yoda-error">Error: {error}</p>}
            {yodaTrans && (
                <div className="yoda-result">
                    <h3>Yoda says:</h3>
                    <p>{yodaTrans}</p>
                </div>
            )}
        </div>
    )
}