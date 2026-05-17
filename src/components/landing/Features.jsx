import { motion } from 'framer-motion';
import { Layers, Zap, Users, Shield, Cloud, Palette } from 'lucide-react';

const features = [
  { icon: Layers, title: 'Kanban Boards', desc: 'Visualize your workflow with drag-and-drop simplicity.' },
  { icon: Zap, title: 'Real-time Sync', desc: 'Collaborate instantly with your team, no refresh needed.' },
  { icon: Users, title: 'Team Management', desc: 'Assign tasks, set permissions, and track progress.' },
  { icon: Shield, title: 'Enterprise Security', desc: 'End-to-end encryption and role-based access.' },
  { icon: Cloud, title: 'Cloud Storage', desc: 'Attach files directly to tasks, always available.' },
  { icon: Palette, title: 'Custom Themes', desc: 'Dark mode, light mode, and fully customizable UI.' },
];

const Features = () => (
  <section id="features" className="py-24 bg-gray-50 dark:bg-gray-900">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold">Everything you need</h2>
        <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Powerful features that blend productivity and design.</p>
      </motion.div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition"
          >
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center mb-4">
              <feat.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2">{feat.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">{feat.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Features;