import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function EmotionalSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="py-32 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-4xl md:text-5xl font-semibold tracking-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            data-testid="text-emotional-title"
          >
            Because Goodbye Shouldn't<br />Mean Forgotten.
          </motion.h2>
        </div>

        <motion.div 
          className="relative rounded-3xl overflow-hidden shadow-2xl"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          data-testid="emotional-showcase"
        >
          <img 
            src="https://images.unsplash.com/photo-1511988617509-a57c8a288659?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&h=1200" 
            alt="Hands holding a phone showing a message from Dad" 
            className="w-full h-[600px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end">
            <div className="p-12 text-white max-w-3xl">
              <motion.div 
                className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
                data-testid="message-preview"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                    <Heart className="text-2xl" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-lg" data-testid="text-message-sender">
                      Message from Dad
                    </p>
                    <p className="text-sm text-white/70" data-testid="text-message-date">
                      Recorded 2025
                    </p>
                  </div>
                </div>
                <p className="text-xl leading-relaxed italic" data-testid="text-message-content">
                  "Leave birthday wishes, advice, or your story.<br />
                  Share love that lives beyond time."
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
