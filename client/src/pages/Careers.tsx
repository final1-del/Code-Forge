import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Briefcase, MapPin, Clock } from "lucide-react";

export default function Careers() {
  const jobs = [
    {
      title: "Senior React Developer",
      type: "Full-time",
      location: "Remote / Hybrid",
      department: "Engineering",
      description: "We are looking for an experienced React developer to lead our frontend team."
    },
    {
      title: "UI/UX Designer Intern",
      type: "Internship",
      location: "On-site",
      department: "Design",
      description: "Join our creative team and learn how to build user-centric digital experiences."
    },
    {
      title: "Backend Developer (Node.js)",
      type: "Full-time",
      location: "Hybrid",
      department: "Engineering",
      description: "Build scalable APIs and microservices for our enterprise clients."
    },
    {
      title: "Digital Marketing Specialist",
      type: "Full-time",
      location: "Remote",
      department: "Marketing",
      description: "Drive growth through SEO, SEM, and content marketing strategies."
    }
  ];

  return (
    <Layout>
      <div className="bg-slate-50 dark:bg-slate-900 py-16 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-heading font-bold mb-4">Join Our Team</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We are always looking for talented individuals who are passionate about technology and innovation.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h2 className="text-2xl font-bold mb-8">Open Positions</h2>
        
        <div className="space-y-6">
          {jobs.map((job, index) => (
            <div key={index} className="bg-card border rounded-lg p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2 mb-2">
                  <span className="text-xs font-semibold px-2 py-1 bg-blue-100 text-blue-700 rounded-full">{job.department}</span>
                </div>
                <h3 className="text-xl font-bold text-foreground">{job.title}</h3>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><Briefcase className="h-4 w-4" /> {job.type}</span>
                  <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {job.location}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">{job.description}</p>
              </div>
              <Link href="/contact">
                <Button className="shrink-0">Apply Now</Button>
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center p-8 border border-dashed border-slate-300 rounded-xl bg-slate-50 dark:bg-slate-900/50">
          <h3 className="text-xl font-bold mb-2">Don't see a role that fits?</h3>
          <p className="text-muted-foreground mb-6">
            We are always open to meeting interesting people. Send us your resume and tell us how you can contribute.
          </p>
          <Link href="/contact">
            <Button variant="outline">Contact HR</Button>
          </Link>
        </div>
      </div>
    </Layout>
  );
}
