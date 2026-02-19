import { FaMusic, FaVideo, FaDownload } from 'react-icons/fa';
import '../styles/DownloadOptions.css';

const DownloadOptions = ({ videoInfo, platform, onDownload }) => {
    const { title, thumbnail, duration, options } = videoInfo;

    const handleDownload = (option) => {
        if (option.downloadUrl) {
            // Open external download link in new tab
            window.open(option.downloadUrl, '_blank');
            if (onDownload) onDownload(option);
            return;
        }

        alert('Download options are unavailable.');
    };

    return (
        <div className="download-options-container">
            <div className="video-preview">
                <img src={thumbnail} alt={title} className="video-thumbnail" />
                <div className="video-info">
                    <h3 className="video-title">{title}</h3>
                    <p className="video-meta">{duration}</p>
                </div>
            </div>

            <div className="options-list">
                {options.map((option, index) => {
                    const isAudio = option.type === 'audio';
                    return (
                        <div key={index} className="option-row">
                            <div className="option-details">
                                <span className="option-icon">
                                    {isAudio ? <FaMusic /> : <FaVideo />}
                                </span>
                                <div className="option-text">
                                    <span className="option-quality">{option.quality}</span>
                                    <span className="option-size">{option.size}</span>
                                </div>
                            </div>
                            <button
                                className="download-btn"
                                onClick={() => handleDownload(option)}
                            >
                                <FaDownload className="btn-icon" />
                                Download
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default DownloadOptions;
