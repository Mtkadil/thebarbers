import {useEffect} from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import {Layout} from './components/Layout';
import {LocalBusinessSchema} from './components/LocalBusinessSchema';
import {HomePage} from './pages/HomePage';
import {ShopPage} from './pages/ShopPage';
import {ServicesPage} from './pages/ServicesPage';
import {GalleryPage} from './pages/GalleryPage';
import {BookingPage} from './pages/BookingPage';
import {ContactPage} from './pages/ContactPage';

function ScrollToTop() {
  const {pathname} = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <LocalBusinessSchema />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/hamza" element={<ShopPage shopId="hamza" />} />
          <Route path="/simo" element={<ShopPage shopId="simo" />} />
          <Route path="/servizi" element={<ServicesPage />} />
          <Route path="/galleria" element={<GalleryPage />} />
          <Route path="/prenota" element={<BookingPage />} />
          <Route path="/contatti" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
