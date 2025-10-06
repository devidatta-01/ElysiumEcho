import { motion } from 'framer-motion';
import { FileSignature, Bitcoin, Archive, Microchip, Gavel, ShieldQuestion } from 'lucide-react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const features = [
  {
    icon: FileSignature,
    title: "Digital Will Generator",
    description: "Create a legally compliant digital will in minutes. Guide your loved ones through your final wishes with clarity.",
    color: "primary"
  },
  {
    icon: Bitcoin,
    title: "Crypto & Account Executor", 
    description: "Securely transfer cryptocurrency and digital accounts to your heirs with automated execution protocols.",
    color: "secondary"
  },
  {
    icon: Archive,
    title: "Memory Capsule Creator",
    description: "Bundle photos, videos, and messages into time-released capsules for birthdays, anniversaries, and milestones.",
    color: "accent"
  },
  {
    icon: Microchip,
    title: "AI Legacy Avatar",
    description: "An optional AI companion trained on your values, stories, and wisdom to answer questions and share guidance.",
    color: "primary"
  },
  {
    icon: Gavel,
    title: "Legal Compliance Engine",
    description: "Stay compliant with estate laws across all 50 states. Automatic updates ensure your documents remain valid.",
    color: "secondary"
  },
  {
    icon: ShieldQuestion,
    title: "Granular Privacy Controls",
    description: "Control exactly who sees what, when they see it, and how they access it. Your privacy, your rules.",
    color: "accent"
  }
];

export default function FeaturesGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="features" className="py-32 bg-muted" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            className="text-4xl md:text-5xl font-semibold tracking-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            data-testid="text-features-title"
          >
            Everything You Need,<br />Nothing You Don't.
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground font-light max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            data-testid="text-features-subtitle"
          >
            Powerful features designed to give you peace of mind and your loved ones comfort.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                className="hover-lift bg-card rounded-2xl p-8 shadow-sm border border-border cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.1 }}
                whileHover={{ y: -8, boxShadow: "0 20px 40px -12px rgba(0, 0, 0, 0.15)" }}
                data-testid={`card-feature-${index}`}
              >
                <div className={`w-14 h-14 rounded-xl bg-${feature.color}/10 flex items-center justify-center mb-6`}>
                  <Icon className={`text-2xl text-${feature.color}`} size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-3" data-testid={`text-feature-title-${index}`}>
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed" data-testid={`text-feature-description-${index}`}>
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
