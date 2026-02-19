import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import { LanguageProvider } from './context/LanguageContext';

function App() {
  return (
    <LanguageProvider>
      <Header />
      <Home />
      <Footer />
    </LanguageProvider>
  );
}

export default App;
