import { motion } from 'framer-motion';
import { Shield, UserCheck, Clock, Lock, Check, Fingerprint } from 'lucide-react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const trustFeatures = [
  {
    icon: Shield,
    title: "Military-Grade Encryption",
    description: "AES-256 encryption ensures your data remains private and secure."
  },
  {
    icon: UserCheck,
    title: "Verified Heir Access", 
    description: "Multi-factor authentication and legal verification protect your legacy."
  },
  {
    icon: Clock,
    title: "Zero-Knowledge Architecture",
    description: "We can't access your data. Only you and your chosen heirs can."
  }
];

export default function TrustSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="security" className="py-32 bg-muted" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6" data-testid="text-trust-title">
              Protected by Design.
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8" data-testid="text-trust-subtitle">
              Every memory, message, and file you store is encrypted end-to-end. Only your verified heirs can unlock what you choose to share.
            </p>
            
            <div className="space-y-6">
              {trustFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    className="flex items-start space-x-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 + index * 0.1 }}
                    data-testid={`card-trust-feature-${index}`}
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="text-primary" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2" data-testid={`text-trust-feature-title-${index}`}>
                        {feature.title}
                      </h4>
                      <p className="text-muted-foreground" data-testid={`text-trust-feature-description-${index}`}>
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div 
            className="flex items-center justify-center"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            data-testid="security-visualization"
          >
            <div className="relative">
              <div className="w-64 h-64 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <Lock className="lock-icon text-8xl text-primary" size={128} />
              </div>
              <motion.div 
                className="absolute -top-4 -right-4 w-24 h-24 rounded-2xl bg-card shadow-lg flex items-center justify-center border border-border"
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : { scale: 0 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: 0.6 }}
              >
                <Check className="text-3xl text-green-500" size={32} />
              </motion.div>
              <motion.div 
                className="absolute -bottom-4 -left-4 w-24 h-24 rounded-2xl bg-card shadow-lg flex items-center justify-center border border-border"
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : { scale: 0 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: 0.8 }}
              >
                <Fingerprint className="text-3xl text-primary" size={32} />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
