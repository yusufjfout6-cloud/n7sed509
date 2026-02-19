import { FaTrash, FaHistory } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import '../styles/HistoryList.css';

const HistoryList = ({ history, onClear, onSelect }) => {
    const { t } = useLanguage();

    if (!history || history.length === 0) return null;

    return (
        <div className="history-container">
            <div className="history-header">
                <h3 className="history-title">
                    <FaHistory /> {t('recentDownloads')}
                </h3>
                <button onClick={onClear} className="clear-btn">
                    <FaTrash /> {t('clear')}
                </button>
            </div>
            <div className="history-list">
                {history.map((item, index) => (
                    <div key={index} className="history-item" onClick={() => onSelect(item)}>
                        <img src={item.thumbnail} alt={item.title} className="history-thumbnail" />
                        <div className="history-details">
                            <p className="history-item-title">{item.title}</p>
                            <span className="history-date">
                                {new Date(item.date).toLocaleDateString()}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HistoryList;
