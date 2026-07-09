import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { primaryNav, navItems } from '@/constants/navigation.js';
import { siteConfig } from '@/constants/site.js';
import { useApp } from '@/context/useApp.js';

export default function Footer() {
  const { labData } = useApp();
  return (
    <footer className="bg-teal-900 text-white">
      <div className="container grid gap-10 py-14 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <img src="/src/assets/icons/brand-mark.svg" alt="" className="h-11 w-11 rounded-agency border border-white/20" />
            <div>
              <p className="font-display text-xl font-extrabold">{siteConfig.name}</p>
              <p className="text-sm text-teal-100">{siteConfig.tagline}</p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-6 text-teal-50">
            A modern diagnostic laboratory built for dependable reports, thoughtful patient support, and fast home collection across Pune.
          </p>
        </div>
        <div>
          <h3 className="font-bold">Explore</h3>
          <div className="mt-4 grid gap-2">
            {primaryNav.slice(1, 7).map((item) => (
              <Link key={item.path} to={item.path} className="text-sm text-teal-50 hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-bold">Branches</h3>
          <div className="mt-4 grid gap-3">
            {labData.branches.map((branch) => (
              <div key={branch.name} className="text-sm text-teal-50">
                <p className="font-semibold text-white">{branch.name}</p>
                <p>{branch.hours}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-bold">Contact</h3>
          <div className="mt-4 grid gap-3 text-sm text-teal-50">
            <a href={`tel:${siteConfig.phone.replaceAll(' ', '')}`} className="flex items-center gap-2 hover:text-white">
              <Phone size={16} /> {siteConfig.phone}
            </a>
            <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 hover:text-white">
              <Mail size={16} /> {siteConfig.email}
            </a>
            <a href={siteConfig.mapUrl} className="flex items-start gap-2 hover:text-white">
              <MapPin size={16} className="mt-1 shrink-0" /> {siteConfig.address}
            </a>
            <Link to={navItems.appointment.path} className="mt-2 rounded-agency bg-white px-4 py-3 text-center text-sm font-bold text-teal-900 hover:bg-teal-50">
              Schedule a Test
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="container flex flex-col gap-2 text-xs text-teal-100 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Aarogya Diagnostics. All rights reserved.</p>
          <p>Built for secure reports, quality protocols, and future backend integration.</p>
        </div>
      </div>
    </footer>
  );
}
