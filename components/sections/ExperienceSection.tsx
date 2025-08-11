'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

type Experience = {
  id: number;
  role: string;
  company: string;
  location: string;
  date: string;
  description: string[];
  skills: string[];
};

export default function ExperienceSection() {
  const experiences: Experience[] = [
    {
      id: 1,
      role: 'Senior Full Stack Developer',
      company: 'Tech Solutions Inc.',
      location: 'Jakarta, Indonesia',
      date: '2022 - Present',
      description: [
        'Led a team of 5 developers in building scalable web applications',
        'Implemented CI/CD pipelines reducing deployment time by 60%',
        'Optimized database queries improving application performance by 40%'
      ],
      skills: ['React', 'Node.js', 'AWS', 'Docker', 'Kubernetes']
    },
    {
      id: 2,
      role: 'Full Stack Developer',
      company: 'Digital Innovations',
      location: 'Bandung, Indonesia',
      date: '2020 - 2022',
      description: [
        'Developed and maintained multiple client websites and applications',
        'Collaborated with cross-functional teams to deliver projects on time',
        'Improved code quality through code reviews and testing'
      ],
      skills: ['JavaScript', 'Python', 'MongoDB', 'Docker']
    },
    {
      id: 3,
      role: 'Frontend Developer',
      company: 'Web Creators',
      location: 'Surabaya, Indonesia',
      date: '2018 - 2020',
      description: [
        'Built responsive user interfaces using modern frameworks',
        'Worked closely with designers to implement pixel-perfect UIs',
        'Optimized web applications for maximum speed and scalability'
      ],
      skills: ['HTML/CSS', 'JavaScript', 'React', 'Redux']
    }
  ];

  return (
    <section id="experience" className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="container px-4 mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <motion.h2 
            className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Work Experience
          </motion.h2>
          <motion.p 
            className="mt-4 text-lg text-slate-600 dark:text-slate-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            My professional journey and key achievements
          </motion.p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <motion.div 
              key={exp.id}
              className="relative pl-8 border-l-2 border-blue-200 dark:border-blue-900"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + index * 0.1, duration: 0.5 }}
            >
              <div className="absolute w-4 h-4 bg-blue-600 rounded-full -left-2 top-1"></div>
              <div className="p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow dark:bg-slate-800">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{exp.role}</h3>
                  <span className="inline-flex items-center px-3 py-1 text-sm font-medium rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                    {exp.date}
                  </span>
                </div>
                
                <div className="flex items-center text-slate-600 dark:text-slate-300 mb-4">
                  <Briefcase className="h-4 w-4 mr-2" />
                  <span className="mr-4">{exp.company}</span>
                  <MapPin className="h-4 w-4 mr-2" />
                  <span>{exp.location}</span>
                </div>
                
                <ul className="space-y-2 mb-4 text-slate-600 dark:text-slate-300">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-blue-500 mr-2">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
                
                <div className="flex flex-wrap gap-2 mt-4">
                  {exp.skills.map((skill, i) => (
                    <span 
                      key={i}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
