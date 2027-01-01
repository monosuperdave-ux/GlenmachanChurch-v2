import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import PlanYourVisit from './pages/PlanYourVisit';
import About from './pages/About';
import ChurchLife from './pages/ChurchLife';
import FamilyCareInCancer from './pages/FamilyCareInCancer';
import Sermons from './pages/Sermons';
import Archive from './pages/Archive';
import McCullough from './pages/McCullough';
import Privacy from './pages/Privacy';
import SayTheirName from './pages/SayTheirName';
import SonshineClub from './pages/SonshineClub';
import Salt from './pages/Salt';
import SupportMinistries from './pages/SupportMinistries';
import Hope from './pages/Hope';
import SundaySchool from './pages/SundaySchool';
import Events from './pages/Events';
import BigBibleRead from './pages/BigBibleRead';
import Christmas from './pages/Christmas';
import Photos from './pages/Photos';
import BoysBrigade from './pages/BoysBrigade';
import GirlsBrigade from './pages/GirlsBrigade';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="plan-your-visit" element={<PlanYourVisit />} />
          <Route path="about" element={<About />} />
          <Route path="hope" element={<Hope />} />
          <Route path="sunday-school" element={<SundaySchool />} />
          <Route path="events" element={<Events />} />
          <Route path="big-bible-read" element={<BigBibleRead />} />
          <Route path="christmas" element={<Christmas />} />
          <Route path="church-life" element={<ChurchLife />} />
          <Route path="photos" element={<Photos />} />
          <Route path="support-ministries" element={<SupportMinistries />} />
          <Route path="family-care-in-cancer" element={<FamilyCareInCancer />} />
          <Route path="sermons" element={<Sermons />} />
          <Route path="archive" element={<Archive />} />
          <Route path="archive/mccullough" element={<McCullough />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="say-their-name" element={<SayTheirName />} />
          <Route path="sonshine-club" element={<SonshineClub />} />
          <Route path="salt" element={<Salt />} />
          <Route path="boys-brigade" element={<BoysBrigade />} />
          <Route path="girls-brigade" element={<GirlsBrigade />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
