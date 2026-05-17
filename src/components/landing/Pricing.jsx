import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { Check } from 'lucide-react';

const plans = [
  { name: 'Starter', price: 'Free', features: ['5 projects', 'Up to 10 members', 'Basic Kanban', 'Community support'] },
  { name: 'Pro', price: '$12/mo', features: ['Unlimited projects', 'Unlimited members', 'Advanced analytics', 'Priority support'] },
  { name: 'Enterprise', price: 'Custom', features: ['SSO', 'Dedicated infra', 'SLA guarantee', 'Custom integrations'] },
];

const Pricing = () => (
  <section id="pricing" className="py-24 bg-gray-50 dark:bg-gray-900">
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-center mb-4">Simple, transparent pricing</h2>
      <p className="text-center text-gray-500 mb-12">No hidden fees. Cancel anytime.</p>
      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`bg-white dark:bg-gray-800 rounded-2xl border p-8 text-center ${i === 1 ? 'border-primary-500 shadow-lg' : 'border-gray-200 dark:border-gray-700'}`}
          >
            <h3 className="text-lg font-semibold mb-2">{plan.name}</h3>
            <p className="text-4xl font-bold mb-6">{plan.price}</p>
            <ul className="space-y-3 mb-8">
              {plan.features.map((f, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Check className="w-4 h-4 text-green-500" /> {f}
                </li>
              ))}
            </ul>
            <Button variant={i === 1 ? 'primary' : 'secondary'} className="w-full">Choose plan</Button>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Pricing;