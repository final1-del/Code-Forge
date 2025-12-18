import { Layout } from "@/components/layout/Layout";
import aboutImage from "@assets/generated_images/software_development_team_in_modern_office.png";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <Layout>
      {/* Page Header */}
      <div className="bg-slate-900 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">About TechNova</h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            We are a team of passionate developers, designers, and educators committed to technological excellence.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <img 
              src={aboutImage} 
              alt="Our Team" 
              className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
            />
          </div>
          <div className="order-1 lg:order-2 space-y-6">
            <h2 className="text-3xl font-heading font-bold text-foreground">Who We Are</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Founded in 2020, TechNova Solutions has grown from a small startup to a leading software development firm. We believe in the power of technology to solve complex business challenges and in the potential of young minds to shape the future.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our dual focus on **Enterprise Solutions** and **Education** allows us to stay at the cutting edge of technology while nurturing the next generation of talent.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {["Expert Team", "Global Clients", "Innovative Approach", "Student Focused"].map((item) => (
                <div key={item} className="flex items-center gap-2 font-medium text-foreground">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-50 dark:bg-slate-900/50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-8 bg-background rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
              <h3 className="text-2xl font-heading font-bold mb-4 text-primary">Our Mission</h3>
              <p className="text-muted-foreground">To deliver innovative digital solutions that drive business success and to empower individuals with the skills to thrive in the tech industry.</p>
            </div>
            <div className="p-8 bg-background rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
              <h3 className="text-2xl font-heading font-bold mb-4 text-primary">Our Vision</h3>
              <p className="text-muted-foreground">To be a global leader in software development and technology education, creating a sustainable ecosystem of innovation and talent.</p>
            </div>
            <div className="p-8 bg-background rounded-xl shadow-sm border border-slate-100 dark:border-slate-800">
              <h3 className="text-2xl font-heading font-bold mb-4 text-primary">Our Values</h3>
              <p className="text-muted-foreground">Integrity, Excellence, Innovation, and Continuous Learning are the pillars that support everything we do.</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
