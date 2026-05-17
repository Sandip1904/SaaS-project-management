import Hero from '../components/landing/Hero';
import Features from '../components/landing/Features';
import Testimonials from '../components/landing/Testimonials';
import Pricing from '../components/landing/Pricing';
import FAQ from '../components/landing/FAQ';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const Landing = () => (
  <div className="bg-white dark:bg-gray-950">
    <nav className="max-w-7xl mx-auto flex items-center justify-between p-6">
      <span className="text-xl font-bold bg-gradient-to-r from-primary-500 to-purple-500 bg-clip-text text-transparent">ProjectPilot</span>
      <div className="flex gap-4">
        <Link to="/login"><Button variant="ghost">Login</Button></Link>
        <Link to="/signup"><Button>Get Started</Button></Link>
      </div>
    </nav>
    <Hero />
    <Features />
    <Testimonials />
    <Pricing />
    <FAQ />
    <footer className="border-t border-gray-200 dark:border-gray-800 py-8 text-center text-sm text-gray-500">
      © 2025 ProjectPilot. All rights reserved.
    </footer>
  </div>
);

export default Landing;