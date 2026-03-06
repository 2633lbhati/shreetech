import { Routes, Route } from 'react-router-dom';
import Home from './components/home';
import ContactPage from './components/ContactPage';
import SupportPage from './components/SupportPage';
import AboutPage from './components/AboutPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/support" element={<SupportPage />} />
      <Route path="/about" element={<AboutPage />} />
    </Routes>
  );
}

export default App;