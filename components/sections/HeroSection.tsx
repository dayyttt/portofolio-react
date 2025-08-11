'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';

export default function HeroSection() {
  const words = ['Full Stack Developer', 'DevOps Engineer', 'Cloud Architect'];
  
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-32">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col items-center text-center">
          <motion.div 
            className="relative z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              Hi, I'm <span className="text-blue-600 dark:text-blue-400">Hidayat</span>
            </motion.h1>
            
            <motion.div className="mt-2 h-16 sm:h-20">
              <motion.span className="text-2xl font-medium text-slate-600 dark:text-slate-300 sm:text-3xl lg:text-4xl">
                {words[0]}
              </motion.span>
            </motion.div>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.2, duration: 0.7 }}
            className="mt-3 text-base text-slate-600 dark:text-slate-300 sm:mt-4 sm:text-lg max-w-2xl mx-auto"
          >
            I build scalable web apps, automate CI/CD, and ship reliable systems in the cloud.
          </motion.p>
          
          <motion.div 
            className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <Button size="lg" className="w-full sm:w-auto">
              View My Work
              <ArrowRight className="ml-1 sm:ml-2 h-4 w-4" />
            </Button>
            
            <a 
              href="#contact" 
              className="text-base font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
            >
              Get in touch →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
