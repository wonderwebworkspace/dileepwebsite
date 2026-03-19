import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../constants';

export default function About() {
  return (
    <section id="about" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">About Me</h2>
          <div className="h-1.5 w-20 bg-emerald-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold text-white mb-6">My Journey</h3>
            <p className="text-gray-400 leading-relaxed mb-8 text-lg">
              {PORTFOLIO_DATA.bio}
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="p-4 bg-zinc-900 rounded-2xl border border-white/5">
                <div className="text-3xl font-bold text-emerald-400 mb-1">3+</div>
                <div className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Years Experience</div>
              </div>
              <div className="p-4 bg-zinc-900 rounded-2xl border border-white/5">
                <div className="text-3xl font-bold text-cyan-400 mb-1">15+</div>
                <div className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Projects Done</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-semibold text-white mb-6">Key Achievements</h3>
            <div className="space-y-6">
              {PORTFOLIO_DATA.achievements.map((item, index) => (
                <div key={index} className="relative pl-8 border-l border-emerald-500/30">
                  <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <div className="text-sm font-bold text-emerald-400 mb-1">{item.year}</div>
                  <h4 className="text-lg font-semibold text-white mb-2">{item.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
