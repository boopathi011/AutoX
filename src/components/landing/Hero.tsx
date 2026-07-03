import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, Shield, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Smart Printing
            <span className="block bg-gradient-to-r from-primary-glow to-secondary-light bg-clip-text text-transparent">
              Reimagined
            </span>
          </h1>
          
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            AutoX eliminates waiting times and chaos at college printing centers. 
            Upload, customize, pay, and pickup - all seamlessly automated.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button asChild variant="hero" size="lg">
              <Link to="/upload" className="gap-3">
                Start Printing
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="glass" size="lg">
              <Link to="/admin">
                Admin Dashboard
              </Link>
            </Button>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex items-center gap-3 text-white/90">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold">No Waiting</p>
                <p className="text-sm text-white/70">Smart queue system</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 text-white/90">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold">Secure</p>
                <p className="text-sm text-white/70">QR code pickup</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 text-white/90">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold">Instant</p>
                <p className="text-sm text-white/70">Real-time updates</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};