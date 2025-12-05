import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowDown } from "lucide-react";

export default function HeroSection() {
  const profileImage = PlaceHolderImages.find(p => p.id === 'profile-headshot');

  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center space-y-4">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none font-headline text-primary">
              Jule Darell P. Fuerzas
            </h1>
            <h2 className="text-xl md:text-2xl font-medium text-foreground/80">
              Computer Science Student
            </h2>
            <p className="max-w-[600px] text-foreground/70 md:text-xl">
              A dedicated and passionate Computer Science student with a strong foundation in software development and a keen interest in creating elegant, efficient solutions for complex problems.
            </p>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size="lg">
                <Link href="#contact">
                  Get in Touch
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                 <Link href="#skills">
                  My Skills <ArrowDown className="ml-2 h-4 w-4"/>
                </Link>
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-center">
            {profileImage && (
              <Image
                src={profileImage.imageUrl}
                alt={profileImage.description}
                data-ai-hint={profileImage.imageHint}
                width={400}
                height={400}
                className="rounded-full object-cover aspect-square shadow-2xl border-4 border-background"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
