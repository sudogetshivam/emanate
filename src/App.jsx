import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { WinterProvider } from './context/WinterContext';
import { ShiroKuroProvider } from './context/ShiroKuroContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import Contact from './pages/Contact';

export default function App() {
  return (
    <WinterProvider>
      <ShiroKuroProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="products" element={<Products />} />
              <Route path="about" element={<About />} />
              <Route path="contact" element={<Contact />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ShiroKuroProvider>
    </WinterProvider>
  );
}
