import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroBg from "@assets/generated_images/abstract_technology_hero_background_with_blue_gradients.png";

export function Hero() {
  return (
    <div className="relative w-full h-[80vh] min-h-[600px] flex items-center overflow-hidden bg-slate-900">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-slate-900/40" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white leading-tight mb-6">
            Building the Future with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Intelligent Software</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed">
            We deliver enterprise-grade digital solutions and empower the next generation of developers through world-class training and internships.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/services">
              <Button size="lg" className="text-lg px-8 py-6">
                Explore Services
              </Button>
            </Link>
            <Link href="/training">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm">
                Join Training
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
