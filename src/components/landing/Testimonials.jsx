import { motion } from 'framer-motion';
import Avatar from '../ui/Avatar';

const testimonials = [
  { name: 'Sarah Chen', role: 'CTO at NovaTech', quote: 'ProjectPilot transformed how our engineering team ships features. It’s a game-changer.' },
  { name: 'Alex Rivera', role: 'Product Manager', quote: 'Finally, a tool that balances power and simplicity. Our cross-functional teams love it.' },
  { name: 'Elena Torres', role: 'Design Lead', quote: 'The Kanban experience rivals Trello, and the collaboration beats Notion. Highly recommended.' }
];

const Testimonials = () => (
  <section className="py-24 bg-white dark:bg-gray-950">
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-center mb-12">Trusted by teams worldwide</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800"
          >
            <div className="flex items-center gap-3 mb-4">
              <Avatar name={t.name} />
              <div>
                <p className="font-medium text-sm">{t.name}</p>
                <p className="text-xs text-gray-500">{t.role}</p>
              </div>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm italic">“{t.quote}”</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;