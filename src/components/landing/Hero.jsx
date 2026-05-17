import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import Button from '../ui/Button';
import { Link } from 'react-router-dom';

const Hero = () => (
  <section className="relative pt-20 pb-32 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <span className="inline-block bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium px-4 py-1 rounded-full mb-4">
          The future of project management
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white max-w-4xl mx-auto">
          Manage projects with <span className="bg-gradient-to-r from-primary-500 to-purple-500 bg-clip-text text-transparent">precision & joy</span>
        </h1>
        <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Streamline your workflow, collaborate in real-time, and deliver faster. The only tool you need to ship great products.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/signup">
            <Button size="lg" className="px-8">Start for free <ArrowRight className="w-4 h-4" /></Button>
          </Link>
          <Button variant="secondary" size="lg" className="px-8"><Play className="w-4 h-4" /> Watch demo</Button>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="mt-20 relative mx-auto max-w-5xl"
      >
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 shadow-2xl overflow-hidden bg-white dark:bg-gray-900">
          <div className="h-8 bg-gray-100 dark:bg-gray-800 flex items-center px-4 gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <img src="https://placehold.co/1200x600/EEE/999?text=Dashboard+Preview" alt="Dashboard preview" className="w-full" />
        </div>
      </motion.div>
    </div>
  </section>
);

export default Hero;