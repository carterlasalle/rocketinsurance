import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
}

const testimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    name: "Emily Chen",
    role: "Chief Operations Officer",
    company: "Orbital Dynamics Inc.",
    avatar: "/testimonials/emily-chen.jpg",
    content: "Rocket Insurance provided us with exceptional coverage for our satellite constellation. Their team took the time to understand our specific needs and developed a tailored solution that gave us peace of mind throughout our deployment phase."
  },
  {
    id: "testimonial-2",
    name: "Michael Rodriguez",
    role: "Mission Director",
    company: "SpaceX",
    avatar: "/testimonials/michael-rodriguez.jpg",
    content: "We've worked with Rocket Insurance for multiple launches, and they've consistently provided outstanding service. Their claims process is efficient, and their team's understanding of the complexities involved in space missions is impressive."
  },
  {
    id: "testimonial-3",
    name: "Sarah Johnson",
    role: "Lead Research Scientist",
    company: "NASA",
    avatar: "/testimonials/sarah-johnson.jpg",
    content: "For our scientific payload mission, we needed specialized coverage that would protect our sensitive equipment. Rocket Insurance developed a comprehensive plan that covered all aspects of our mission, from pre-launch testing to in-orbit operations."
  },
  {
    id: "testimonial-4",
    name: "James Wilson",
    role: "Director of Risk Management",
    company: "Blue Origin",
    avatar: "/testimonials/james-wilson.jpg",
    content: "The level of expertise at Rocket Insurance is unmatched. They truly understand the risks associated with space missions and provide innovative solutions that give us confidence in our operations."
  }
];

export function Testimonials() {
  return (
    <section className="bg-muted/30 py-16 md:py-24">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Trusted by Leaders in Space Exploration
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Hear from our clients about their experience with Rocket Payload Insurance.
          </p>
        </div>
        
        <Carousel className="w-full max-w-5xl mx-auto">
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id} className="md:basis-1/1 lg:basis-1/1">
                <Card className="border-none bg-background shadow-sm">
                  <CardHeader className="flex flex-row items-center gap-4 pb-2">
                    <Avatar>
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-lg font-semibold">{testimonial.name}</h3>
                      <CardDescription>{testimonial.role}, {testimonial.company}</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="relative">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-8 w-8 text-muted-foreground/20 absolute -top-4 -left-4"
                        aria-hidden="true"
                      >
                        <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
                        <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
                      </svg>
                      <p className="text-lg pt-4 italic text-muted-foreground">
                        {testimonial.content}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center gap-2 mt-8">
            <CarouselPrevious className="static" />
            <CarouselNext className="static" />
          </div>
        </Carousel>
      </div>
    </section>
  );
} 