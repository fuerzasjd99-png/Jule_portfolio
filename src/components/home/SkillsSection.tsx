import SkillsChart from "./SkillsChart";

export default function SkillsSection() {
  return (
    <section id="skills" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline text-primary">
              My Skills
            </h2>
            <p className="max-w-[900px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Beyond programming, I've cultivated a range of skills that help me approach problems creatively and collaboratively. Here's a look at my proficiency in key areas.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-4xl py-12">
            <SkillsChart />
        </div>
      </div>
    </section>
  );
}
