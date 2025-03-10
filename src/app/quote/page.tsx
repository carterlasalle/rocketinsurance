import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

export const metadata: Metadata = {
  title: "Get a Quote | Rocket Insurance",
  description: "Request a customized insurance quote for your space payload mission.",
};

export default function QuotePage() {
  return (
    <div className="container px-4 py-16 md:py-24">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4">Get a Free Quote</h1>
          <p className="text-xl text-muted-foreground">
            Fill out the form below to receive a customized insurance quote for your space mission.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Mission Details</CardTitle>
            <CardDescription>
              Provide information about your mission to help us create an accurate quote.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Contact Information</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="first-name">First name</Label>
                    <Input id="first-name" placeholder="John" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last-name">Last name</Label>
                    <Input id="last-name" placeholder="Doe" required />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="john.doe@example.com" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone number</Label>
                    <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input id="company" placeholder="Acme Space, Inc." required />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-medium">Payload Information</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="mission-name">Mission name</Label>
                  <Input id="mission-name" placeholder="e.g., Orbital Comms Sat 1" required />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="payload-type">Payload type</Label>
                    <Select>
                      <SelectTrigger id="payload-type">
                        <SelectValue placeholder="Select payload type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="satellite">Satellite</SelectItem>
                        <SelectItem value="scientific">Scientific Instrument</SelectItem>
                        <SelectItem value="commercial">Commercial Cargo</SelectItem>
                        <SelectItem value="human">Human Spaceflight</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="payload-value">Estimated payload value (USD)</Label>
                    <Input id="payload-value" type="number" placeholder="e.g., 10000000" required />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="launch-date">Estimated launch date</Label>
                    <Input id="launch-date" type="date" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mission-duration">Mission duration</Label>
                    <Select>
                      <SelectTrigger id="mission-duration">
                        <SelectValue placeholder="Select duration" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0-1">Less than 1 year</SelectItem>
                        <SelectItem value="1-3">1-3 years</SelectItem>
                        <SelectItem value="3-5">3-5 years</SelectItem>
                        <SelectItem value="5-10">5-10 years</SelectItem>
                        <SelectItem value="10+">More than 10 years</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="launch-provider">Launch provider</Label>
                  <Input id="launch-provider" placeholder="e.g., SpaceX, ULA, Arianespace" />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-medium">Coverage Needs</h3>
                
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="pre-launch" />
                    <Label htmlFor="pre-launch" className="font-normal">Pre-launch coverage</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="launch" />
                    <Label htmlFor="launch" className="font-normal">Launch coverage</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="in-orbit" />
                    <Label htmlFor="in-orbit" className="font-normal">In-orbit coverage</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="third-party" />
                    <Label htmlFor="third-party" className="font-normal">Third-party liability</Label>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="additional-info">Additional information</Label>
                  <Textarea
                    id="additional-info"
                    placeholder="Please provide any additional details about your mission that might be relevant for your insurance quote."
                    rows={4}
                  />
                </div>
              </div>
              
              <Button type="submit" className="w-full">Request Quote</Button>
              
              <p className="text-sm text-muted-foreground text-center">
                By submitting this form, you agree to our privacy policy and terms of service.
                One of our specialists will contact you within 24 hours.
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
} 