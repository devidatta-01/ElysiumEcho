import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function ClosingCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="relative py-40 overflow-hidden video-overlay" ref={ref}>
      <img 
        src="https://images.unsplash.com/photo-1495954484750-af469f2f9be5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2400&h=1200" 
        alt="Sunrise over ocean representing continuity and hope" 
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="max-w-4xl mx-auto px-6 text-center text-white">
        <motion.h2 
          className="text-4xl md:text-6xl font-semibold tracking-tight mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          data-testid="text-closing-title"
        >
          Your Story Deserves<br />to Outlive You.
        </motion.h2>
        <motion.p 
          className="text-xl md:text-2xl font-light mb-12 opacity-90"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          data-testid="text-closing-subtitle"
        >
          Private. Secure. Forever.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
        >
          <Button 
            className="px-10 py-5 rounded-full bg-white text-foreground text-lg font-medium shadow-2xl hover:bg-gray-100 transition-all"
            data-testid="button-begin-today"
          >
            Begin Today
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
