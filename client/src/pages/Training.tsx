import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import trainingImage from "@assets/generated_images/students_learning_coding_in_workshop.png";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

export default function Training() {
  const courses = [
    {
      title: "Full Stack Web Development",
      duration: "6 Months",
      level: "Beginner to Advanced",
      topics: ["HTML/CSS", "JavaScript", "React", "Node.js", "Database Design"],
      badge: "Most Popular"
    },
    {
      title: "Data Science & AI",
      duration: "4 Months",
      level: "Intermediate",
      topics: ["Python", "Pandas", "Machine Learning", "Deep Learning", "NLP"],
      badge: "Trending"
    },
    {
      title: "App Development (Flutter)",
      duration: "3 Months",
      level: "Beginner",
      topics: ["Dart", "Flutter Widgets", "State Management", "API Integration"],
      badge: "New"
    }
  ];

  return (
    <Layout>
      <div className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-cover bg-center" style={{ backgroundImage: `url(${trainingImage})` }}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">Master the Skills of Tomorrow</h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Industry-standard training programs designed to launch your career in technology. 
              Learn from experts, work on real projects, and get certified.
            </p>
            <Link href="/contact">
              <Button size="lg" className="text-lg px-8">Apply Now</Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-heading font-bold mb-4">Our Training Programs</h2>
          <p className="text-muted-foreground">Choose the path that fits your career goals.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div key={index} className="bg-card border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col">
              <div className="p-6 flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <Badge variant="secondary" className="mb-2">{course.duration}</Badge>
                  {course.badge && <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-none">{course.badge}</Badge>}
                </div>
                <h3 className="text-2xl font-heading font-bold mb-2">{course.title}</h3>
                <p className="text-sm text-muted-foreground mb-6">Level: {course.level}</p>
                
                <div className="space-y-3">
                  <p className="font-semibold text-sm text-foreground">What you'll learn:</p>
                  <ul className="space-y-2">
                    {course.topics.map((topic, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Check className="h-4 w-4 text-green-500" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="p-6 bg-slate-50 dark:bg-slate-900 border-t">
                <Link href="/contact">
                  <Button className="w-full">Enroll Now</Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Internship Section */}
        <div className="mt-24">
          <div className="bg-primary rounded-2xl p-8 md:p-16 text-white text-center md:text-left flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Internship Program</h2>
              <p className="text-blue-100 text-lg mb-6 leading-relaxed">
                Gain hands-on experience by working on live projects. Our internship program bridges the gap between theory and practice, giving you the confidence to step into the corporate world.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <li className="flex items-center gap-2"><div className="h-2 w-2 bg-white rounded-full"/> Real-world projects</li>
                <li className="flex items-center gap-2"><div className="h-2 w-2 bg-white rounded-full"/> Senior mentorship</li>
                <li className="flex items-center gap-2"><div className="h-2 w-2 bg-white rounded-full"/> Performance Certificates</li>
                <li className="flex items-center gap-2"><div className="h-2 w-2 bg-white rounded-full"/> Pre-placement offers</li>
              </ul>
              <Link href="/careers">
                <Button size="lg" variant="secondary" className="font-bold text-primary">View Openings</Button>
              </Link>
            </div>
            <div className="w-full md:w-1/3 bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20 text-center">
               <h3 className="text-2xl font-bold mb-2">Next Batch</h3>
               <p className="text-4xl font-bold text-yellow-300 mb-2">Starts July 1st</p>
               <p className="text-sm text-blue-100">Limited seats available</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
