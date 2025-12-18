import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import serviceImage from "@assets/generated_images/abstract_ai_visualization_with_neural_nodes.png";
import { Code, Smartphone, Database, Globe, Shield, BarChart } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Globe className="h-12 w-12 text-primary" />,
      title: "Web Application Development",
      description: "Custom web applications built with React, Next.js, and Node.js. We create responsive, fast, and SEO-friendly websites that convert."
    },
    {
      icon: <Smartphone className="h-12 w-12 text-primary" />,
      title: "Mobile App Development",
      description: "Native iOS and Android apps using React Native and Flutter. We build intuitive mobile experiences that users love."
    },
    {
      icon: <Database className="h-12 w-12 text-primary" />,
      title: "Cloud & DevOps",
      description: "Scalable cloud infrastructure on AWS, Azure, or Google Cloud. CI/CD pipelines, containerization with Docker and Kubernetes."
    },
    {
      icon: <BarChart className="h-12 w-12 text-primary" />,
      title: "AI & Data Analytics",
      description: "Leverage the power of data with our AI and Machine Learning solutions. Predictive analytics, NLP, and computer vision."
    },
    {
      icon: <Code className="h-12 w-12 text-primary" />,
      title: "API Integration",
      description: "Seamless integration of third-party APIs and development of robust RESTful and GraphQL APIs for your systems."
    },
    {
      icon: <Shield className="h-12 w-12 text-primary" />,
      title: "Cybersecurity Consulting",
      description: "Protect your digital assets with our security audits, penetration testing, and implementation of best security practices."
    }
  ];

  return (
    <Layout>
      <div className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: `url(${serviceImage})` }}></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Our Services</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            We transform ideas into digital reality with cutting-edge technology and expert craftsmanship.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-xl transition-all hover:-translate-y-1 border-slate-200 dark:border-slate-800">
              <CardHeader>
                <div className="mb-4 p-4 bg-slate-50 dark:bg-slate-900 rounded-full w-fit">
                  {service.icon}
                </div>
                <CardTitle className="text-2xl font-bold">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-20 bg-primary/5 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-heading font-bold mb-6">Need a Custom Solution?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            We understand that every business is unique. Let's discuss your specific requirements and build a solution tailored to your needs.
          </p>
          <Link href="/contact">
            <Button size="lg" className="text-lg px-8">Get a Quote</Button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
