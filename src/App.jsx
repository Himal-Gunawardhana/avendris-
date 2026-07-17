import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import Research from './pages/Research';
import Contact from './pages/Contact';
import Donate from './pages/Donate';

import ProgramPage from './pages/ProgramPage';

import Impact from './pages/Impact';
import News from './pages/News';
import Resources from './pages/Resources';
import Volunteer from './pages/Volunteer';
import Careers from './pages/Careers';
import Partnerships from './pages/Partnerships';
import Media from './pages/Media';
import FAQ from './pages/FAQ';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Accessibility from './pages/Accessibility';

// Placeholder for unbuilt pages (Keeping for 404)
const Placeholder = ({ title }) => (
  <div className="container section section-bg-white" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
    <h1 style={{ color: 'var(--primary-color)' }}>{title}</h1>
    <p>This page is currently under development as part of Phase 2.</p>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          {/* Core Pages */}
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="programs" element={<Programs />} />
          <Route path="programs/:id" element={<ProgramPage />} />
          <Route path="research" element={<Research />} />
          <Route path="contact" element={<Contact />} />
          <Route path="donate" element={<Donate />} />
          
          {/* Institutional Pages */}
          <Route path="impact" element={<Impact />} />
          <Route path="news" element={<News />} />
          <Route path="resources" element={<Resources />} />
          <Route path="volunteer" element={<Volunteer />} />
          <Route path="careers" element={<Careers />} />
          <Route path="partnerships" element={<Partnerships />} />
          <Route path="media" element={<Media />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="accessibility" element={<Accessibility />} />
          
          <Route path="*" element={<Placeholder title="404 - Page Not Found" />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
