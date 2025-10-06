import { motion } from 'framer-motion';
import { Vault, History, Bot, Check } from 'lucide-react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const experiences = [
  {
    icon: Vault,
    title: "Digital Vault",
    description: "Store passwords, documents, and messages securely. Everything encrypted, everything protected, everything yours.",
    features: [
      "End-to-end encryption",
      "Secure file storage", 
      "Password management"
    ],
    color: "primary",
    delay: 0
  },
  {
    icon: History,
    title: "Legacy History",
    description: "An auto-curated life story for loved ones. Milestones, memories, and moments that define who you are.",
    features: [
      "Photo & video timeline",
      "Story curation tools",
      "Milestone markers"
    ],
    color: "secondary",
    delay: 0.1
  },
  {
    icon: Bot,
    title: "AI Heir",
    description: "An optional memory interface that shares your voice, values, and guidance with future generations.",
    features: [
      "Voice preservation",
      "Value-based responses",
      "Guided conversations"
    ],
    color: "accent",
    delay: 0.2
  }
];

export default function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="py-32 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            className="text-4xl md:text-5xl font-semibold tracking-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            data-testid="text-experience-title"
          >
            A Simple Way to Prepare<br />for What Matters Most.
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground font-light max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            data-testid="text-experience-subtitle"
          >
            Three powerful tools designed with care, security, and simplicity at their core.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={exp.title}
                className="experience-panel bg-card rounded-2xl p-8 shadow-sm border border-border hover:shadow-lg"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: exp.delay }}
                whileHover={{ scale: 1.02 }}
                data-testid={`card-experience-${index}`}
              >
                <div className={`w-16 h-16 rounded-2xl bg-${exp.color}/10 flex items-center justify-center mb-6`}>
                  <Icon className={`text-3xl text-${exp.color}`} size={32} />
                </div>
                <h3 className="text-2xl font-semibold mb-4" data-testid={`text-${exp.title.toLowerCase().replace(/\s+/g, '-')}-title`}>
                  {exp.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6" data-testid={`text-${exp.title.toLowerCase().replace(/\s+/g, '-')}-description`}>
                  {exp.description}
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  {exp.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start" data-testid={`text-${exp.title.toLowerCase().replace(/\s+/g, '-')}-feature-${featureIndex}`}>
                      <Check className={`text-${exp.color} mt-1 mr-3 flex-shrink-0`} size={16} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
