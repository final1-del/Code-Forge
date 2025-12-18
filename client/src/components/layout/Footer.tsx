import { Code2, Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-200 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-heading font-bold text-xl text-white">
            <Code2 className="h-8 w-8 text-primary" />
            <span>TechNova</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Empowering businesses with cutting-edge software solutions and shaping the next generation of tech talent through world-class training.
          </p>
        </div>

        <div>
          <h3 className="font-heading font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><Link href="/about"><a className="hover:text-primary transition-colors">About Us</a></Link></li>
            <li><Link href="/services"><a className="hover:text-primary transition-colors">Services</a></Link></li>
            <li><Link href="/training"><a className="hover:text-primary transition-colors">Training Programs</a></Link></li>
            <li><Link href="/contact"><a className="hover:text-primary transition-colors">Contact</a></Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-semibold text-white mb-4">Services</h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>Web Development</li>
            <li>Mobile Apps</li>
            <li>Cloud Solutions</li>
            <li>AI & Machine Learning</li>
            <li>UI/UX Design</li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-semibold text-white mb-4">Contact</h3>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-primary shrink-0" />
              <span>123 Tech Park, Silicon Valley, CA 94025</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-primary shrink-0" />
              <span>+1 (555) 123-4567</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-primary shrink-0" />
              <span>contact@technova.com</span>
            </li>
          </ul>
          <div className="flex gap-4 mt-6">
            <a href="#" className="hover:text-primary transition-colors"><Facebook className="h-5 w-5" /></a>
            <a href="#" className="hover:text-primary transition-colors"><Twitter className="h-5 w-5" /></a>
            <a href="#" className="hover:text-primary transition-colors"><Linkedin className="h-5 w-5" /></a>
            <a href="#" className="hover:text-primary transition-colors"><Instagram className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} TechNova Solutions. All rights reserved.
      </div>
    </footer>
  );
}
