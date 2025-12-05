import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline text-primary">
            Let's Connect
          </h2>
          <p className="mx-auto max-w-[600px] text-foreground/70 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Have a project in mind, a question, or just want to say hi? I'd love to hear from you.
          </p>
        </div>
        <div className="mx-auto w-full max-w-sm lg:max-w-md space-y-2">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
