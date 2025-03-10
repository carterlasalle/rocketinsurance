import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <div className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background to-muted/30" />
      
      {/* Space-themed background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-blue-500 animate-pulse" style={{ animationDelay: "0.5s" }} />
        <div className="absolute top-1/3 left-1/2 w-3 h-3 rounded-full bg-blue-300 animate-pulse" style={{ animationDelay: "1.5s" }} />
        <div className="absolute top-1/2 left-1/3 w-1 h-1 rounded-full bg-violet-400 animate-pulse" style={{ animationDelay: "2s" }} />
        <div className="absolute top-2/3 left-2/3 w-2 h-2 rounded-full bg-indigo-400 animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-3/4 left-1/4 w-2 h-2 rounded-full bg-blue-400 animate-pulse" style={{ animationDelay: "3s" }} />
        <div className="absolute top-1/5 left-3/4 w-1 h-1 rounded-full bg-blue-200 animate-pulse" style={{ animationDelay: "0.7s" }} />
      </div>
      
      <div className="container relative z-10 px-4 py-24 md:py-32 lg:py-40">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tighter">
            Secure Your Space Mission with Confidence
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl">
            Rocket Payload Insurance provides comprehensive coverage solutions for commercial and scientific missions, ensuring your valuable payloads are protected throughout their journey to space.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button size="lg" asChild>
              <Link href="/quote">
                Get a Free Quote
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/services">
                Explore Services
              </Link>
            </Button>
          </div>
          
          <div className="w-full max-w-md mx-auto mt-8 p-4 rounded-lg bg-muted/40 backdrop-blur border">
            <p className="text-sm font-medium">Trusted by leading space agencies and private companies</p>
            <div className="flex justify-between items-center mt-4 text-muted-foreground">
              <div>SpaceX</div>
              <div>NASA</div>
              <div>Blue Origin</div>
              <div>ESA</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 