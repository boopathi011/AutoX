import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/landing/Hero";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Clock, Smartphone, CreditCard, BarChart3, Users } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      
      {/* Features Section */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose AutoX?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Transform your college printing experience with smart automation and seamless convenience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-6 bg-gradient-card shadow-card hover:shadow-elegant transition-smooth">
              <div className="w-12 h-12 bg-primary-glow/20 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">No More Waiting</h3>
              <p className="text-muted-foreground">
                Smart queue management eliminates long lines. Track your position and get real-time updates.
              </p>
            </Card>

            <Card className="p-6 bg-gradient-card shadow-card hover:shadow-elegant transition-smooth">
              <div className="w-12 h-12 bg-success/20 rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-success" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Secure & Private</h3>
              <p className="text-muted-foreground">
                End-to-end encryption and QR code pickup ensure your documents remain completely private.
              </p>
            </Card>

            <Card className="p-6 bg-gradient-card shadow-card hover:shadow-elegant transition-smooth">
              <div className="w-12 h-12 bg-warning/20 rounded-lg flex items-center justify-center mb-4">
                <Smartphone className="w-6 h-6 text-warning" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Mobile Friendly</h3>
              <p className="text-muted-foreground">
                Upload from anywhere, anytime. Mobile-optimized interface for students on the go.
              </p>
            </Card>

            <Card className="p-6 bg-gradient-card shadow-card hover:shadow-elegant transition-smooth">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                <CreditCard className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Digital Payments</h3>
              <p className="text-muted-foreground">
                UPI, cards, e-wallets, and prepaid credits. Instant cost estimation and digital receipts.
              </p>
            </Card>

            <Card className="p-6 bg-gradient-card shadow-card hover:shadow-elegant transition-smooth">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Admin Analytics</h3>
              <p className="text-muted-foreground">
                Real-time monitoring, usage analytics, and printer management for efficient operations.
              </p>
            </Card>

            <Card className="p-6 bg-gradient-card shadow-card hover:shadow-elegant transition-smooth">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">User Friendly</h3>
              <p className="text-muted-foreground">
                Intuitive interface designed for students. Bulk uploads, previews, and customization options.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to revolutionize your printing experience?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of students already using AutoX for hassle-free printing
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="glass" size="lg">
              Start Printing Now
            </Button>
            <Button variant="outline" size="lg" className="bg-white text-primary hover:bg-white/90">
              Admin Login
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}