import MLayout from './main/components/Layout';

import Layout from './contact-page1/components/Layout';
import PLayout from './popup1/components/Layout';
import FLayout from './404/components/Layout';
import TLayout from './404-2/components/Layout';
import GLayout from './404-3/components/Layout';
import QLayout from './popup2/components/Layout';
import HLayout from './popup3/components/Layout';
import WLayout from './contact-page2/components/Layout';

import { Routes, Route } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
import './index.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Outlet />} />
      <Route index element={<MLayout />} />
      <Route path="contact-page1" element={<Layout />} />
      <Route path="popup1" element={<PLayout />} />
      <Route path="404-page1" element={<FLayout />} />
      <Route path="404-page2" element={<TLayout />} />
      <Route path="404-page3" element={<GLayout />} />
      <Route path="popup2" element={<QLayout />} />
      <Route path="popup3" element={<HLayout />} />
      <Route path="contact-page2" element={<WLayout />} />
    </Routes>
  );
}

export default App;
