import { Layout } from "@/components/layout/Layout";
import { Hero } from "@/components/home/Hero";
import { Code, Smartphone, Cloud, Brain, GraduationCap, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Home() {
  const services = [
    {
      icon: <Code className="h-10 w-10 text-primary" />,
      title: "Web Development",
      description: "Scalable, high-performance web applications built with modern frameworks like React and Node.js."
    },
    {
      icon: <Smartphone className="h-10 w-10 text-primary" />,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile solutions for iOS and Android that deliver exceptional user experiences."
    },
    {
      icon: <Cloud className="h-10 w-10 text-primary" />,
      title: "Cloud Solutions",
      description: "Secure and scalable cloud infrastructure setup, migration, and management on AWS and Azure."
    },
    {
      icon: <Brain className="h-10 w-10 text-primary" />,
      title: "AI & ML",
      description: "Intelligent automation, predictive analytics, and custom AI solutions to drive business growth."
    }
  ];

  return (
    <Layout>
      <Hero />
      
      {/* Services Preview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Comprehensive Tech Solutions
            </h2>
            <p className="text-lg text-muted-foreground">
              From enterprise software to cutting-edge AI, we provide end-to-end digital transformation services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow border-slate-200 dark:border-slate-800">
                  <CardHeader>
                    <div className="mb-4 p-3 bg-primary/10 w-fit rounded-lg">
                      {service.icon}
                    </div>
                    <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button size="lg" variant="outline">View All Services</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Training Section Preview */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-primary text-sm font-semibold mb-2">
              Education & Growth
            </div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
              Launch Your Tech Career With Us
            </h2>
            <p className="text-lg text-muted-foreground">
              Join our industry-focused training programs and internships designed to bridge the gap between academic learning and professional requirements.
            </p>
            <ul className="space-y-4">
              {[
                "Live Project Experience",
                "Mentorship from Senior Developers",
                "Job Placement Assistance",
                "Industry Recognized Certification"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="pt-4">
              <Link href="/training">
                <Button size="lg" className="gap-2">
                  Explore Programs <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800">
               {/* Using a placeholder-like gradient if no specific image is set here, but we will rely on the page logic */}
               <div className="bg-gradient-to-br from-blue-600 to-purple-600 aspect-video flex items-center justify-center p-8">
                  <GraduationCap className="h-32 w-32 text-white/20" />
                  <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-2xl">
                    1000+ Students Trained
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
            Ready to Transform Your Digital Presence?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Whether you need a software solution or want to kickstart your career, we are here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="text-primary font-bold text-lg px-8 py-6">
                Contact Us Today
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
