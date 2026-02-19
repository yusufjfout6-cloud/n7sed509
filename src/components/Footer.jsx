import { useLanguage } from '../context/LanguageContext';
import '../styles/Footer.css';

const Footer = () => {
    const { t } = useLanguage();

    return (
        <footer className="footer">
            <div className="container footer-content">
                <p>&copy; {new Date().getFullYear()} n7sed. {t('footerRights')}</p>
                <div className="footer-links">
                    <a href="#" className="footer-link">{t('privacy')}</a>
                    <a href="#" className="footer-link">{t('terms')}</a>
                    <a href="#" className="footer-link">{t('contact')}</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
