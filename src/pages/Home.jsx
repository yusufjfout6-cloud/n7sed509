import { useState, useEffect } from 'react';
import PlatformSelector from '../components/PlatformSelector';
import UrlInput from '../components/UrlInput';
import DownloadOptions from '../components/DownloadOptions';
import HistoryList from '../components/HistoryList';
import Loader from '../components/Loader';
import { fetchVideoInfo } from '../services/api';
import { useLanguage } from '../context/LanguageContext';
import '../styles/Home.css';

const Home = () => {
    const [platform, setPlatform] = useState(null);
    const [loading, setLoading] = useState(false);
    const [videoInfo, setVideoInfo] = useState(null);
    const [error, setError] = useState(null);
    const [history, setHistory] = useState([]);

    const { t } = useLanguage();

    useEffect(() => {
        try {
            const savedHistory = localStorage.getItem('downloadHistory');
            if (savedHistory) {
                setHistory(JSON.parse(savedHistory));
            }
        } catch (e) {
            console.error('Failed to parse history', e);
        }
    }, []);

    const saveHistory = (newHistory) => {
        setHistory(newHistory);
        localStorage.setItem('downloadHistory', JSON.stringify(newHistory));
    };

    const handlePlatformSelect = (id) => {
        setPlatform(id);
        setVideoInfo(null);
        setError(null);
    };

    const handleScan = async (url) => {
        setLoading(true);
        setError(null);
        setVideoInfo(null);

        try {
            const data = await fetchVideoInfo(url, platform);
            setVideoInfo(data);
        } catch (err) {
            setError(err.message || t('errorFetch'));
        } finally {
            setLoading(false);
        }
    };

    const handleDownloadSuccess = (option) => {
        if (!videoInfo) return;

        const newEntry = {
            ...videoInfo,
            date: new Date().toISOString(),
            platform: platform
        };

        const newHistory = [newEntry, ...history].slice(0, 10);
        saveHistory(newHistory);
    };

    const handleClearHistory = () => {
        saveHistory([]);
    };

    const handleHistorySelect = (item) => {
        setPlatform(item.platform);
        setVideoInfo(item);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <main className="home-container container">
            <div className="hero-section">
                <h1 className="main-title">
                    {t('heroTitle')} <br />
                    <span className="highlight">{t('heroHighlight')}</span>
                </h1>
                <p className="subtitle">
                    {t('heroSubtitle')}
                </p>
            </div>

            <PlatformSelector
                selectedPlatform={platform}
                onSelect={handlePlatformSelect}
            />

            {platform && (
                <UrlInput
                    platform={platform}
                    onScan={handleScan}
                    isLoading={loading}
                />
            )}

            {loading && <Loader message={t('fetching')} />}

            {error && (
                <div className="error-banner">
                    {error}
                </div>
            )}

            {videoInfo && !loading && (
                <DownloadOptions
                    videoInfo={videoInfo}
                    platform={platform}
                    onDownload={handleDownloadSuccess}
                />
            )}

            <HistoryList
                history={history}
                onClear={handleClearHistory}
                onSelect={handleHistorySelect}
            />
        </main>
    );
};

export default Home;
