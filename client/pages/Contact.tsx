import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Calendar,
  Users,
  Star,
  CheckCircle,
  Globe,
  Shield,
  Award,
} from "lucide-react";

export default function Contact() {
  const offices = [
    {
      id: 1,
      name: "Beverly Hills Office",
      address: "123 Luxury Lane, Beverly Hills, CA 90210",
      phone: "(555) 123-4567",
      email: "beverlyhills@estateflow.com",
      hours: "Mon-Fri: 9AM-6PM, Weekend: By appointment",
      image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg",
      specialties: ["Luxury Homes", "Celebrity Properties", "Investment"],
    },
    {
      id: 2,
      name: "Manhattan Office",
      address: "456 Park Avenue, Manhattan, NY 10022",
      phone: "(555) 234-5678",
      email: "manhattan@estateflow.com",
      hours: "Mon-Fri: 8AM-7PM, Weekend: By appointment",
      image:
        "https://images.pexels.com/photos/8572163/pexels-photo-8572163.jpeg",
      specialties: ["Penthouses", "Condos", "Commercial"],
    },
    {
      id: 3,
      name: "Miami Office",
      address: "789 Ocean Drive, Miami, FL 33139",
      phone: "(555) 345-6789",
      email: "miami@estateflow.com",
      hours: "Mon-Fri: 9AM-6PM, Weekend: By appointment",
      image:
        "https://images.pexels.com/photos/5028927/pexels-photo-5028927.jpeg",
      specialties: ["Waterfront", "International", "Vacation Homes"],
    },
  ];

  const contactMethods = [
    {
      icon: Phone,
      title: "Call Us",
      description: "Speak directly with our expert agents",
      contact: "(555) 123-4567",
      availability: "Mon-Fri 9AM-6PM PST",
    },
    {
      icon: Mail,
      title: "Email Us",
      description: "Send us your detailed requirements",
      contact: "hello@estateflow.com",
      availability: "Response within 2 hours",
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Get instant answers to your questions",
      contact: "Available on website",
      availability: "24/7 support",
    },
    {
      icon: Calendar,
      title: "Schedule Meeting",
      description: "Book a consultation with our experts",
      contact: "Online booking",
      availability: "Flexible scheduling",
    },
  ];

  const stats = [
    { icon: Users, number: "500+", label: "Satisfied Clients" },
    { icon: Star, number: "4.9", label: "Average Rating" },
    { icon: CheckCircle, number: "10K+", label: "Properties Sold" },
    { icon: Award, number: "25+", label: "Industry Awards" },
  ];

  const certifications = [
    "National Association of Realtors (NAR)",
    "Certified Luxury Home Marketing Specialist",
    "International Real Estate Federation",
    "Better Business Bureau A+ Rating",
    "Licensed Real Estate Brokers",
  ];

  const languages = [
    "English",
    "Spanish",
    "French",
    "Mandarin",
    "Italian",
    "German",
    "Portuguese",
    "Japanese",
  ];

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <h1 className="text-4xl lg:text-5xl font-display font-bold mb-6">
            Contact Our Expert Team
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            Ready to find your dream home or sell your property? Our
            award-winning real estate professionals are here to guide you
            through every step of your real estate journey with personalized
            service and expert market knowledge.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="outline" className="bg-primary/5">
              <Globe className="w-4 h-4 mr-1" />
              Global Reach
            </Badge>
            <Badge variant="outline" className="bg-primary/5">
              <Shield className="w-4 h-4 mr-1" />
              Licensed & Insured
            </Badge>
            <Badge variant="outline" className="bg-primary/5">
              <Award className="w-4 h-4 mr-1" />
              Award Winning
            </Badge>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="text-center hover:shadow-lg transition-shadow"
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-2xl font-bold text-primary mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Contact Methods */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">
              Get In Touch
            </h2>
            <p className="text-lg text-muted-foreground">
              Choose your preferred way to connect with us
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <method.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{method.title}</h3>
                  <p className="text-muted-foreground text-sm mb-3">
                    {method.description}
                  </p>
                  <div className="text-primary font-medium text-sm mb-1">
                    {method.contact}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {method.availability}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-display font-semibold mb-6">
                  Send us a message
                </h2>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">
                        First Name *
                      </label>
                      <Input placeholder="John" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">
                        Last Name *
                      </label>
                      <Input placeholder="Doe" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">
                        Email *
                      </label>
                      <Input type="email" placeholder="john@example.com" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">
                        Phone
                      </label>
                      <Input type="tel" placeholder="(555) 123-4567" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">
                        Property Type
                      </label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select property type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="house">House</SelectItem>
                          <SelectItem value="condo">Condo</SelectItem>
                          <SelectItem value="villa">Villa</SelectItem>
                          <SelectItem value="penthouse">Penthouse</SelectItem>
                          <SelectItem value="commercial">Commercial</SelectItem>
                          <SelectItem value="land">Land</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">
                        Budget Range
                      </label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="under-1m">Under $1M</SelectItem>
                          <SelectItem value="1m-3m">$1M - $3M</SelectItem>
                          <SelectItem value="3m-5m">$3M - $5M</SelectItem>
                          <SelectItem value="5m-10m">$5M - $10M</SelectItem>
                          <SelectItem value="over-10m">Over $10M</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Preferred Location
                    </label>
                    <Input placeholder="e.g., Beverly Hills, Manhattan, Miami" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Message *
                    </label>
                    <Textarea
                      placeholder="Tell us about your dream home, investment goals, or any specific requirements..."
                      className="min-h-[120px]"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">
                        Preferred Contact Method
                      </label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="How should we contact you?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="email">Email</SelectItem>
                          <SelectItem value="phone">Phone Call</SelectItem>
                          <SelectItem value="text">Text Message</SelectItem>
                          <SelectItem value="any">Any Method</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">
                        Best Time to Contact
                      </label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="When can we reach you?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="morning">
                            Morning (9AM-12PM)
                          </SelectItem>
                          <SelectItem value="afternoon">
                            Afternoon (12PM-5PM)
                          </SelectItem>
                          <SelectItem value="evening">
                            Evening (5PM-8PM)
                          </SelectItem>
                          <SelectItem value="anytime">Anytime</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button className="w-full" size="lg">
                    Send Message
                    <Mail className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Info Sidebar */}
          <div className="space-y-6">
            {/* Quick Contact */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 flex items-center">
                  <Phone className="w-5 h-5 mr-2 text-primary" />
                  Quick Contact
                </h3>
                <div className="space-y-3">
                  <div>
                    <div className="font-medium">Main Office</div>
                    <div className="text-primary">(555) 123-4567</div>
                    <div className="text-sm text-muted-foreground">
                      24/7 Emergency Line
                    </div>
                  </div>
                  <div>
                    <div className="font-medium">Email</div>
                    <div className="text-primary">hello@estateflow.com</div>
                    <div className="text-sm text-muted-foreground">
                      Response within 2 hours
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Languages */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 flex items-center">
                  <Globe className="w-5 h-5 mr-2 text-primary" />
                  Languages We Speak
                </h3>
                <div className="flex flex-wrap gap-2">
                  {languages.map((language, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {language}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Certifications */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 flex items-center">
                  <Award className="w-5 h-5 mr-2 text-primary" />
                  Certifications
                </h3>
                <ul className="space-y-2">
                  {certifications.map((cert, index) => (
                    <li key={index} className="flex items-start text-sm">
                      <CheckCircle className="w-4 h-4 text-gold mr-2 mt-0.5 flex-shrink-0" />
                      {cert}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card className="bg-primary/5">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2 text-primary">
                  Emergency Contact
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  For urgent property matters outside business hours
                </p>
                <Button variant="outline" className="w-full">
                  <Phone className="w-4 h-4 mr-2" />
                  (555) 999-URGENT
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Office Locations */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">
              Our Locations
            </h2>
            <p className="text-lg text-muted-foreground">
              Visit us at any of our premium office locations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {offices.map((office) => (
              <Card
                key={office.id}
                className="overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={office.image}
                    alt={office.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-semibold text-lg">{office.name}</h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <MapPin className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="font-medium">Address</div>
                        <div className="text-sm text-muted-foreground">
                          {office.address}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Phone className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="font-medium">Phone</div>
                        <div className="text-sm text-muted-foreground">
                          {office.phone}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Mail className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="font-medium">Email</div>
                        <div className="text-sm text-muted-foreground">
                          {office.email}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Clock className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="font-medium">Hours</div>
                        <div className="text-sm text-muted-foreground">
                          {office.hours}
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="font-medium mb-2">Specialties</div>
                      <div className="flex flex-wrap gap-1">
                        {office.specialties.map((specialty, index) => (
                          <Badge
                            key={index}
                            variant="outline"
                            className="text-xs"
                          >
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-secondary rounded-2xl p-8 mb-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-display font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground">
              Quick answers to common questions about our services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-2">
                How quickly do you respond to inquiries?
              </h3>
              <p className="text-sm text-muted-foreground">
                We respond to all inquiries within 2 hours during business
                hours, and within 24 hours on weekends.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">
                Do you offer virtual consultations?
              </h3>
              <p className="text-sm text-muted-foreground">
                Yes! We offer virtual consultations via video call for your
                convenience, especially for international clients.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">What areas do you serve?</h3>
              <p className="text-sm text-muted-foreground">
                We serve premium markets in CA, NY, FL, and select international
                locations including Monaco and London.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">
                Do you work with international buyers?
              </h3>
              <p className="text-sm text-muted-foreground">
                Absolutely! We have extensive experience with international
                transactions and multilingual staff.
              </p>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <Card className="bg-primary text-white">
          <CardContent className="p-12 text-center">
            <h2 className="text-2xl lg:text-3xl font-display font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Don't wait – your dream home is out there waiting for you. Contact
              us today and let's make it happen!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gold hover:bg-gold-600 text-black font-semibold"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now: (555) 123-4567
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-primary"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Schedule Consultation
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
