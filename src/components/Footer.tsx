import { PORTFOLIO_DATA } from '../constants';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-12 bg-zinc-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              JOE.Developer
            </div>
            <p className="text-gray-500 text-sm">
              Building modern digital experiences with passion.
            </p>
          </div>

          <div className="flex gap-6">
            <a href={PORTFOLIO_DATA.contact.github} className="text-gray-400 hover:text-emerald-400 transition-colors">
              <Github size={24} />
            </a>
            <a href={PORTFOLIO_DATA.contact.linkedin} className="text-gray-400 hover:text-emerald-400 transition-colors">
              <Linkedin size={24} />
            </a>
            <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">
              <Twitter size={24} />
            </a>
            <a href={`mailto:${PORTFOLIO_DATA.contact.email}`} className="text-gray-400 hover:text-emerald-400 transition-colors">
              <Mail size={24} />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} {PORTFOLIO_DATA.name} | All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
