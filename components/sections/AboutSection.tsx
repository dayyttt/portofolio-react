'use client';

import { motion } from 'framer-motion';
import { Briefcase, Code, Server } from 'lucide-react';

export default function AboutSection() {
  const features = [
    {
      icon: <Code className="h-6 w-6 text-blue-600 dark:text-blue-400" />,
      title: 'Full-Stack Development',
      description: 'Building responsive and performant web applications using modern frameworks and best practices.'
    },
    {
      icon: <Server className="h-6 w-6 text-blue-600 dark:text-blue-400" />,
      title: 'DevOps & Cloud',
      description: 'Designing and implementing CI/CD pipelines and cloud infrastructure for scalable applications.'
    },
    {
      icon: <Briefcase className="h-6 w-6 text-blue-600 dark:text-blue-400" />,
      title: 'Professional Experience',
      description: 'Years of experience delivering high-quality software solutions for various industries.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="container px-4 mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <motion.h2 
            className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            About Me
          </motion.h2>
          <motion.p 
            className="mt-4 text-lg text-slate-600 dark:text-slate-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            A passionate developer with expertise in building scalable web applications and cloud infrastructure.
          </motion.p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow dark:bg-slate-800"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-50 dark:bg-blue-900/30 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-300">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
