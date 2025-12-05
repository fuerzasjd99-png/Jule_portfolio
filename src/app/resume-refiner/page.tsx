import ResumeRefiner from "@/components/resume/ResumeRefiner";

export default function ResumeRefinerPage() {
  return (
    <div className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline text-primary">
              AI-Powered Resume Refiner
            </h1>
            <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Paste your raw resume or job experience below. Our AI, acting as an expert recruiter, will rephrase and refine it to maximize its appeal and help you stand out.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-4xl py-12">
          <ResumeRefiner />
        </div>
      </div>
    </div>
  );
}
