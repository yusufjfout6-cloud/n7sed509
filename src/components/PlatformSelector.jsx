import { FaYoutube, FaTiktok, FaInstagram } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import '../styles/PlatformSelector.css';

const platforms = [
    { id: 'youtube', name: 'YouTube', icon: FaYoutube, color: '#FF0000' },
    { id: 'tiktok', name: 'TikTok', icon: FaTiktok, color: '#000000' },
    { id: 'instagram', name: 'Instagram', icon: FaInstagram, color: '#E1306C' },
];

const PlatformSelector = ({ selectedPlatform, onSelect }) => {
    const { t } = useLanguage();

    return (
        <div className="platform-selector-container">
            <h2 className="section-title">{t('selectPlatform')}</h2>
            <div className="platforms-grid">
                {platforms.map((platform) => {
                    const Icon = platform.icon;
                    const isSelected = selectedPlatform === platform.id;
                    return (
                        <button
                            key={platform.id}
                            className={`platform-card ${isSelected ? 'selected' : ''}`}
                            onClick={() => onSelect(platform.id)}
                            aria-pressed={isSelected}
                        >
                            <div className="icon-wrapper" style={{ color: platform.color }}>
                                <Icon size={40} />
                            </div>
                            <span className="platform-name">{platform.name}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default PlatformSelector;
