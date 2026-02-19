import { useState } from 'react';
import { FaPaste, FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import '../styles/UrlInput.css';

const UrlInput = ({ platform, onScan, isLoading }) => {
    const [url, setUrl] = useState('');
    const [error, setError] = useState('');
    const { t, language } = useLanguage();

    const handlePaste = async () => {
        try {
            const text = await navigator.clipboard.readText();
            setUrl(text);
            setError('');
        } catch (err) {
            console.error('Failed to read clipboard', err);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!url) {
            setError(t('errorUrl'));
            return;
        }
        if (!url.toLowerCase().includes(platform)) {
            // Note: simple check, might block legitimate short URLs but mostly ok for mock
            // setError(t('errorPlatformUrl', { platform }));
            // Allow for demo purposes
        }
        setError('');
        onScan(url);
    };

    const ArrowIcon = language === 'ar' ? FaArrowLeft : FaArrowRight;

    return (
        <form className="url-input-container" onSubmit={handleSubmit}>
            <div className={`input-wrapper ${error ? 'error' : ''}`}>
                <input
                    type="text"
                    placeholder={t('pastePlaceholder')}
                    value={url}
                    onChange={(e) => {
                        setUrl(e.target.value);
                        if (error) setError('');
                    }}
                    className="url-input"
                    disabled={isLoading}
                    dir="ltr" // URL always LTR
                />
                <button
                    type="button"
                    className="paste-btn"
                    onClick={handlePaste}
                    title={t('pasteBtn')}
                >
                    <FaPaste />
                </button>
                <button
                    type="submit"
                    className="scan-btn"
                    disabled={isLoading || !url}
                    title={t('scanBtn')}
                >
                    <ArrowIcon />
                </button>
            </div>
            {error && <p className="error-msg">{error}</p>}
        </form>
    );
};

export default UrlInput;
