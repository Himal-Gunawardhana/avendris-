import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Home from './pages/Home';
import CERI from './pages/CERI';
import Programs from './pages/Programs';
import ProgramPage from './pages/ProgramPage';
import UnitedStates from './pages/UnitedStates';
import GlobalLiberia from './pages/GlobalLiberia';
import Impact from './pages/Impact';
import Partnerships from './pages/Partnerships';
import About from './pages/About';
import Donate from './pages/Donate';
import Contact from './pages/Contact';

// Institutional Pages
import Governance from './pages/Governance';
import Careers from './pages/Careers';
import FinancialTransparency from './pages/FinancialTransparency';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Accessibility from './pages/Accessibility';
import Nondiscrimination from './pages/Nondiscrimination';
import Leadership from './pages/Leadership';

// Placeholder for unbuilt pages (Keeping for 404)
const Placeholder = ({ title }) => (
  <div className="container section section-bg-white" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
    <h1 style={{ color: 'var(--primary-color)' }}>{title}</h1>
    <p>This page is currently under development.</p>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          {/* Core Pages */}
          <Route index element={<Home />} />
          <Route path="ceri" element={<CERI />} />
          <Route path="programs" element={<Programs />} />
          <Route path="programs/:id" element={<ProgramPage />} />
          <Route path="united-states" element={<UnitedStates />} />
          <Route path="global-liberia" element={<GlobalLiberia />} />
          <Route path="impact" element={<Impact />} />
          <Route path="partnerships" element={<Partnerships />} />
          <Route path="about" element={<About />} />
          <Route path="donate" element={<Donate />} />
          <Route path="contact" element={<Contact />} />
          
          {/* Institutional Pages */}
          <Route path="governance" element={<Governance />} />
          <Route path="careers" element={<Careers />} />
          <Route path="financial-transparency" element={<FinancialTransparency />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="accessibility" element={<Accessibility />} />
          <Route path="nondiscrimination" element={<Nondiscrimination />} />
          <Route path="leadership" element={<Leadership />} />
          
          <Route path="*" element={<Placeholder title="404 - Page Not Found" />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
