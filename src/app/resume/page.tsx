import DownloadableResume from "@/components/resume/DownloadableResume";

export default function ResumePage() {
  return (
    <div className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline text-primary">
              My Resume
            </h1>
            <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Here is a summary of my skills, experience, and education. You can download a copy for your convenience.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-4xl py-12">
          <DownloadableResume />
        </div>
      </div>
    </div>
  );
}
