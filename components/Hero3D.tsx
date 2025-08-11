'use client';

import { motion } from 'framer-motion';

export default function Hero3D() {
  return (
    <div className="relative mx-auto h-72 w-72 md:h-96 md:w-96">
      <div className={`absolute inset-0 rounded-full bg-gradient-to-br from-purple-100 to-blue-100 dark:from-slate-800 dark:to-slate-900`} />
      <div className="relative h-full w-full overflow-hidden rounded-full p-2">
        <motion.div
          className="h-full w-full rounded-full overflow-hidden"
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <div className="relative h-full w-full">
            <div className="absolute inset-0 bg-white/30 backdrop-blur-sm rounded-full"></div>
            <img
              src="/profil.png"
              alt="Profile"
              className="h-full w-full object-cover object-center rounded-full"
              width={400}
              height={400}
              loading="eager"
              style={{ filter: 'blur(0.5px)' }}
            />
          </div>
          <div className="absolute inset-0 rounded-full border-4 border-white/30 dark:border-slate-800/50" />
        </motion.div>
      </div>
    </div>
  );
}
