import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Rocket Insurance",
  description: "Learn about Rocket Insurance, our mission, and our commitment to providing comprehensive insurance solutions for space payloads.",
};

export default function AboutPage() {
  return (
    <div className="container px-4 py-16 md:py-24">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">About Rocket Insurance</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="lead text-xl text-muted-foreground mb-6">
            We are the leading provider of specialized insurance solutions for space-bound payloads, 
            protecting valuable assets throughout their entire mission lifecycle.
          </p>
          
          <h2 className="text-2xl font-semibold mt-10 mb-4">Our Mission</h2>
          <p>
            At Rocket Insurance, our mission is to enable the future of space exploration and 
            commercialization by providing comprehensive risk management solutions that protect 
            valuable payloads from pre-launch through deployment and operation.
          </p>
          
          <h2 className="text-2xl font-semibold mt-10 mb-4">Our Expertise</h2>
          <p>
            With decades of combined experience in aerospace engineering, risk assessment, and 
            insurance underwriting, our team brings unparalleled expertise to the specialized 
            field of space payload insurance.
          </p>
          <p>
            We work closely with launch providers, satellite manufacturers, and payload developers 
            to understand the unique risks associated with each mission and develop tailored 
            insurance solutions that provide peace of mind.
          </p>
          
          <h2 className="text-2xl font-semibold mt-10 mb-4">Our Approach</h2>
          <p>
            Space missions involve complex logistics and numerous points of potential failure. 
            Our approach combines technical expertise with innovative insurance products to 
            address these unique challenges:
          </p>
          <ul className="list-disc pl-6 mt-4 space-y-2">
            <li>Comprehensive risk assessment by aerospace engineers</li>
            <li>Tailored coverage options for different mission profiles</li>
            <li>Streamlined claims process designed for quick resolution</li>
            <li>Ongoing support throughout the entire mission lifecycle</li>
            <li>Partnerships with leading reinsurers for robust financial backing</li>
          </ul>
          
          <h2 className="text-2xl font-semibold mt-10 mb-4">Our Commitment</h2>
          <p>
            We are committed to the growth and success of the commercial space industry. By 
            providing specialized insurance solutions, we help mitigate the financial risks 
            associated with space missions, enabling more organizations to reach for the stars.
          </p>
        </div>
      </div>
    </div>
  );
} 