import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Particles from './particles';

export default function HeroSection() {
  return (
    <section className="hero-gradient min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      <Particles />
      
      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <motion.h1 
          className="text-5xl md:text-7xl font-semibold tracking-tight mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          data-testid="text-hero-title"
        >
          Live Forever Through<br />
          <span className="gradient-text">What You Leave Behind.</span>
        </motion.h1>
        
        <motion.p 
          className="text-xl md:text-2xl text-muted-foreground font-light max-w-3xl mx-auto mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          data-testid="text-hero-subtitle"
        >
          A secure, human way to preserve your digital legacy, automate your estate, and share memories that outlast time.
        </motion.p>
        
        <motion.div 
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
        >
          <Button 
            className="px-8 py-4 rounded-full btn-primary text-lg font-medium shadow-lg min-w-[200px]"
            data-testid="button-start-legacy"
          >
            <ArrowRight className="mr-2 h-5 w-5" />
            Start Your Legacy
          </Button>
          <Button 
            variant="outline"
            className="px-8 py-4 rounded-full btn-secondary text-lg font-medium min-w-[200px]"
            data-testid="button-watch-story"
          >
            <Play className="mr-2 h-5 w-5" />
            Watch the Story
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
