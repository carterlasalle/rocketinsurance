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

export const metadata: Metadata = {
  title: "Contact Us | Rocket Insurance",
  description: "Get in touch with our team of space insurance experts to discuss your mission's insurance needs.",
};

export default function ContactPage() {
  return (
    <div className="container px-4 py-16 md:py-24">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-bold tracking-tight mb-6">Contact Us</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Our team of space insurance experts is ready to help you protect your valuable payload.
            Reach out to us for a consultation or any questions you might have.
          </p>

          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-2">Email</h2>
              <p className="text-muted-foreground">info@rocketinsurance.com</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2">Phone</h2>
              <p className="text-muted-foreground">+1 (555) 123-4567</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2">Address</h2>
              <address className="text-muted-foreground not-italic">
                1234 Launch Pad Avenue<br />
                Suite 500<br />
                Houston, TX 77001<br />
                United States
              </address>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2">Office Hours</h2>
              <p className="text-muted-foreground">Monday-Friday: 9am-6pm EST</p>
            </div>
          </div>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Send Us a Message</CardTitle>
              <CardDescription>
                Fill out the form below and one of our experts will get back to you within 24 hours.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="first-name">First name</Label>
                    <Input id="first-name" placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last-name">Last name</Label>
                    <Input id="last-name" placeholder="Doe" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="john.doe@example.com" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input id="company" placeholder="Acme Space, Inc." />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your mission and insurance needs"
                    rows={4}
                  />
                </div>
                
                <Button type="submit" className="w-full">Send Message</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
} 