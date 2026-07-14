import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import Research from './pages/Research';
import Contact from './pages/Contact';
import Donate from './pages/Donate';

// Placeholder for unbuilt pages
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
          {/* Phase 1 Core Pages */}
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="programs" element={<Programs />} />
          <Route path="research" element={<Research />} />
          <Route path="contact" element={<Contact />} />
          <Route path="donate" element={<Donate />} />
          
          {/* Phase 2 Placeholders (Examples of the 200+ structure) */}
          <Route path="volunteer" element={<Placeholder title="Volunteer" />} />
          <Route path="careers" element={<Placeholder title="Careers" />} />
          <Route path="partnerships" element={<Placeholder title="Partnership Portal" />} />
          <Route path="resources" element={<Placeholder title="Resource Center" />} />
          <Route path="media" element={<Placeholder title="Media Center" />} />
          <Route path="faq" element={<Placeholder title="FAQ" />} />
          <Route path="privacy" element={<Placeholder title="Privacy Policy" />} />
          <Route path="terms" element={<Placeholder title="Terms of Use" />} />
          <Route path="accessibility" element={<Placeholder title="Accessibility Statement" />} />
          
          <Route path="*" element={<Placeholder title="404 - Page Not Found" />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
