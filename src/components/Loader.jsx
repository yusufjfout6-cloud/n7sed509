import '../styles/Loader.css';

const Loader = ({ message = 'Processing...' }) => {
    return (
        <div className="loader-container">
            <div className="spinner">
                <div className="spinner-inner"></div>
            </div>
            <p className="loader-text">{message}</p>
        </div>
    );
};

export default Loader;
