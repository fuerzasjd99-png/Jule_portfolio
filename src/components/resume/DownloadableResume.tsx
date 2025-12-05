"use client";

import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Loader2, Download, Briefcase, GraduationCap, Star, Mail, Phone, Linkedin, ExternalLink } from 'lucide-react';
import { Separator } from '../ui/separator';

declare const html2pdf: any;

export default function DownloadableResume() {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = () => {
    setIsDownloading(true);
    const element = document.getElementById('resume-content');
    const opt = {
      margin:       0.5,
      filename:     'JuleFuerzas_Resume.pdf',
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().from(element).set(opt).save().then(() => {
      setIsDownloading(false);
    });
  };

  const ResumeContent = () => (
    <div className="space-y-6 text-left text-sm">
      <div>
        <h2 className="text-2xl font-bold font-headline text-primary">Jule Darell P. Fuerzas</h2>
        <p className="text-lg text-foreground/80">Computer Science Student</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-foreground/70 mt-2">
          <a href="mailto:jule.fuerzas@example.com" className="flex items-center gap-1 hover:text-primary"><Mail className="h-3 w-3" /> jule.fuerzas@example.com</a>
          <span className="flex items-center gap-1"><Phone className="h-3 w-3" /> (123) 456-7890</span>
          <a href="https://linkedin.com/in/julefuerzas" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-primary"><Linkedin className="h-3 w-3" /> linkedin.com/in/julefuerzas</a>
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-lg font-bold font-headline flex items-center gap-2 mb-2"><Briefcase /> Experience</h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-bold">Software Engineer Intern</h4>
            <p className="text-foreground/80">Tech Solutions Inc. | Summer 2023</p>
            <ul className="list-disc list-inside mt-1 space-y-1 text-foreground/70">
              <li>Developed and maintained features for a large-scale web application using React and Node.js.</li>
              <li>Collaborated with a team of 10 engineers in an Agile environment, participating in daily stand-ups and sprint planning.</li>
              <li>Improved API response time by 15% through query optimization and caching strategies.</li>
            </ul>
          </div>
        </div>
      </div>

       <div>
        <h3 className="text-lg font-bold font-headline flex items-center gap-2 mb-2"><GraduationCap /> Education</h3>
        <div className="space-y-2">
           <div>
            <h4 className="font-bold">Bachelor of Science in Computer Science</h4>
            <p className="text-foreground/80">University of Technology | 2021 - 2025 (Expected)</p>
            <p className="text-foreground/70">GPA: 3.8/4.0 | Dean's List for 4 consecutive semesters.</p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold font-headline flex items-center gap-2 mb-2"><Star /> Skills</h3>
        <div className="space-y-2">
          <p><span className="font-semibold">Programming Languages:</span> JavaScript (ES6+), TypeScript, Python, Java, C++</p>
          <p><span className="font-semibold">Frameworks & Libraries:</span> React, Next.js, Node.js, Express, Tailwind CSS</p>
          <p><span className="font-semibold">Databases:</span> MongoDB, PostgreSQL, Firebase</p>
          <p><span className="font-semibold">Tools & Platforms:</span> Git, Docker, Vercel, Google Cloud Platform</p>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold font-headline flex items-center gap-2 mb-2"><ExternalLink /> Projects</h3>
        <div className="space-y-4">
          <div>
            <h4 className="font-bold">Portfolio Website (This one!)</h4>
            <p className="text-foreground/70">A personal portfolio built with Next.js and ShadCN UI, featuring GenAI capabilities for resume refinement.</p>
          </div>
           <div>
            <h4 className="font-bold">E-commerce Platform</h4>
            <p className="text-foreground/70">A full-stack e-commerce site with user authentication, product catalog, and a Stripe-integrated checkout process.</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div className='space-y-1.5'>
                <CardTitle className="font-headline text-primary">Resume</CardTitle>
                <CardDescription>Jule Darell P. Fuerzas</CardDescription>
            </div>
          <Button onClick={handleDownload} disabled={isDownloading}>
            {isDownloading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Download className="mr-2 h-4 w-4" />
            )}
            Download PDF
          </Button>
        </CardHeader>
        <CardContent id="resume-content" className="bg-background p-6 md:p-8">
           <ResumeContent />
        </CardContent>
      </Card>
    </div>
  );
}
