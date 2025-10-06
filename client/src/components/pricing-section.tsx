import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const pricingPlans = [
  {
    title: "Free",
    price: "$0",
    description: "Forever free for basic protection",
    features: [
      { name: "Digital vault storage (5GB)", included: true },
      { name: "Basic memory storage", included: true },
      { name: "Simple will generator", included: true },
      { name: "1 verified heir", included: true },
      { name: "Legacy automation", included: false },
      { name: "AI companion", included: false }
    ],
    cta: "Get Started Free",
    popular: false
  },
  {
    title: "Pro",
    price: "$9.99",
    description: "per month, billed annually",
    features: [
      { name: "Everything in Free, plus:", included: true, bold: true },
      { name: "Unlimited vault storage", included: true },
      { name: "Full legacy automation", included: true },
      { name: "AI Legacy Avatar", included: true },
      { name: "Unlimited heirs", included: true },
      { name: "Priority support", included: true },
      { name: "Crypto account executor", included: true }
    ],
    cta: "Start Pro Trial",
    popular: true
  }
];

export default function PricingSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="pricing" className="py-32 bg-background" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            className="text-4xl md:text-5xl font-semibold tracking-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            data-testid="text-pricing-title"
          >
            Simple, Transparent Pricing
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground font-light"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            data-testid="text-pricing-subtitle"
          >
            Choose the plan that works for you. No hidden fees, cancel anytime.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              className={`pricing-card hover-lift rounded-3xl p-10 border-2 relative overflow-hidden ${
                plan.popular ? 'border-primary' : 'border-border'
              }`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.1 }}
              whileHover={{ y: -8, boxShadow: "0 20px 40px -12px rgba(0, 0, 0, 0.15)" }}
              data-testid={`card-pricing-${plan.title.toLowerCase()}`}
            >
              {plan.popular && (
                <div className="absolute top-6 right-6 bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                  Popular
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-semibold mb-2" data-testid={`text-pricing-${plan.title.toLowerCase()}-title`}>
                  {plan.title}
                </h3>
                <div className="text-5xl font-bold mb-2" data-testid={`text-pricing-${plan.title.toLowerCase()}-price`}>
                  {plan.price}
                </div>
                <p className="text-muted-foreground" data-testid={`text-pricing-${plan.title.toLowerCase()}-description`}>
                  {plan.description}
                </p>
              </div>
              
              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, featureIndex) => (
                  <li 
                    key={featureIndex} 
                    className={`flex items-start ${!feature.included ? 'text-muted-foreground' : ''}`}
                    data-testid={`text-pricing-${plan.title.toLowerCase()}-feature-${featureIndex}`}
                  >
                    {feature.included ? (
                      <Check className="text-primary mt-1 mr-3 flex-shrink-0" size={16} />
                    ) : (
                      <X className="mr-3 mt-1 flex-shrink-0" size={16} />
                    )}
                    <span className={feature.bold ? 'font-semibold' : ''}>{feature.name}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                className={`w-full py-4 rounded-full font-medium text-lg ${
                  plan.popular ? 'btn-primary shadow-lg' : 'btn-secondary'
                }`}
                data-testid={`button-pricing-${plan.title.toLowerCase()}`}
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.p 
          className="text-center text-muted-foreground mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
          data-testid="text-pricing-guarantee"
        >
          All plans include bank-level security and 24/7 data protection. Cancel anytime, no questions asked.
        </motion.p>
      </div>
    </section>
  );
}
