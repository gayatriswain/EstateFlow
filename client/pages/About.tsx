import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Award,
  Home,
  Clock,
  Star,
  CheckCircle,
  Globe,
  TrendingUp,
  Shield,
  Heart,
  Target,
  Zap,
} from "lucide-react";

export default function About() {
  const stats = [
    {
      icon: Home,
      number: "10K+",
      label: "Properties Sold",
      description: "Successfully closed transactions",
    },
    {
      icon: Clock,
      number: "25+",
      label: "Years Experience",
      description: "Decades of market expertise",
    },
    {
      icon: Users,
      number: "500+",
      label: "Happy Clients",
      description: "Satisfied customers worldwide",
    },
    {
      icon: Award,
      number: "50+",
      label: "Awards Won",
      description: "Industry recognition and honors",
    },
  ];

  const values = [
    {
      icon: Shield,
      title: "Trust & Integrity",
      description:
        "We believe in transparent communication and honest dealing in every transaction.",
      color: "bg-blue-500/10 text-blue-600",
    },
    {
      icon: Star,
      title: "Excellence",
      description:
        "We strive for perfection in every aspect of our service, from initial consultation to closing.",
      color: "bg-gold/10 text-gold",
    },
    {
      icon: Heart,
      title: "Client-Centric",
      description:
        "Your dreams and goals are at the center of everything we do.",
      color: "bg-red-500/10 text-red-600",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description:
        "Local expertise with international connections and market knowledge.",
      color: "bg-green-500/10 text-green-600",
    },
  ];

  const team = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Founder & CEO",
      image:
        "https://images.pexels.com/photos/8815915/pexels-photo-8815915.jpeg",
      bio: "With over 20 years in luxury real estate, Sarah founded EstateFlow with a vision to redefine the real estate experience. She specializes in high-end properties and has facilitated over $1B in transactions.",
      specialties: [
        "Luxury Homes",
        "Celebrity Properties",
        "Investment Strategy",
      ],
      experience: "20+ years",
      sales: "$1B+",
      education: "MBA Real Estate Finance, Wharton School",
      certifications: [
        "Certified Luxury Home Marketing Specialist",
        "Graduate Realtor Institute",
      ],
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "VP of Luxury Sales",
      image:
        "https://images.pexels.com/photos/8815915/pexels-photo-8815915.jpeg",
      bio: "Michael brings extensive experience in waterfront and commercial properties. His analytical approach and market insights have helped countless clients make informed investment decisions.",
      specialties: [
        "Waterfront Properties",
        "Commercial Real Estate",
        "International Sales",
      ],
      experience: "15+ years",
      sales: "$750M+",
      education: "MS Finance, Columbia Business School",
      certifications: [
        "Certified Commercial Investment Member",
        "International Real Estate Specialist",
      ],
    },
    {
      id: 3,
      name: "Amanda Rodriguez",
      role: "Director of Client Services",
      image:
        "https://images.pexels.com/photos/8815915/pexels-photo-8815915.jpeg",
      bio: "Amanda's passion for helping first-time buyers and her multilingual abilities make her invaluable to our diverse clientele. She's known for her patience and dedication to client education.",
      specialties: ["First-Time Buyers", "Condominiums", "Relocation Services"],
      experience: "8+ years",
      sales: "$200M+",
      education: "BA Business Administration, UCLA",
      certifications: [
        "Accredited Buyer's Representative",
        "Certified Relocation Professional",
      ],
    },
    {
      id: 4,
      name: "David Kim",
      role: "Investment Advisor",
      image:
        "https://images.pexels.com/photos/8815915/pexels-photo-8815915.jpeg",
      bio: "David's background in finance and real estate investment makes him our go-to expert for portfolio development and market analysis. He helps clients build wealth through strategic property investments.",
      specialties: [
        "Investment Properties",
        "Portfolio Development",
        "Market Analysis",
      ],
      experience: "12+ years",
      sales: "$400M+",
      education: "CFA, MBA Finance, Stanford",
      certifications: [
        "Certified Investment Property Exchange",
        "Real Estate Investment Advisor",
      ],
    },
  ];

  const timeline = [
    {
      year: "1999",
      title: "Foundation",
      description:
        "EstateFlow was founded with a mission to transform luxury real estate experiences.",
    },
    {
      year: "2005",
      title: "Expansion",
      description:
        "Opened our Manhattan office and expanded into the New York luxury market.",
    },
    {
      year: "2010",
      title: "International",
      description:
        "Launched international division with partnerships in Monaco and London.",
    },
    {
      year: "2015",
      title: "Innovation",
      description:
        "Pioneered virtual reality property tours and advanced digital marketing.",
    },
    {
      year: "2020",
      title: "Digital Evolution",
      description:
        "Fully integrated digital platforms for seamless remote transactions.",
    },
    {
      year: "2024",
      title: "Future Vision",
      description:
        "Leading the industry with AI-powered property matching and sustainable luxury.",
    },
  ];

  const achievements = [
    "Top 1% of Real Estate Agents Nationally",
    "$2B+ in Career Sales Volume",
    "Wall Street Journal Top Real Estate Team",
    "Luxury Real Estate Magazine's Elite Agent",
    "Better Business Bureau A+ Rating",
    "National Association of Realtors President's Circle",
    "International Luxury Alliance Member",
    "Certified B Corporation for Social Responsibility",
  ];

  const services = [
    {
      title: "Luxury Residential Sales",
      description: "Exclusive representation for high-end properties",
      icon: Home,
    },
    {
      title: "Investment Consulting",
      description: "Strategic real estate investment guidance",
      icon: TrendingUp,
    },
    {
      title: "Property Management",
      description: "Full-service property management solutions",
      icon: Shield,
    },
    {
      title: "Relocation Services",
      description: "Comprehensive relocation and lifestyle services",
      icon: Globe,
    },
    {
      title: "Market Analysis",
      description: "In-depth market research and valuation",
      icon: Target,
    },
    {
      title: "Concierge Services",
      description: "White-glove service for every need",
      icon: Star,
    },
  ];

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <h1 className="text-4xl lg:text-5xl font-display font-bold mb-6">
            About EstateFlow
          </h1>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-8">
            For over 25 years, EstateFlow has been redefining luxury real estate
            with unparalleled service, market expertise, and an unwavering
            commitment to our clients' success. We don't just sell properties –
            we create lasting relationships and help shape dreams into reality.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="outline" className="bg-primary/5">
              <Award className="w-4 h-4 mr-1" />
              Award Winning
            </Badge>
            <Badge variant="outline" className="bg-primary/5">
              <Shield className="w-4 h-4 mr-1" />
              Licensed & Insured
            </Badge>
            <Badge variant="outline" className="bg-primary/5">
              <Globe className="w-4 h-4 mr-1" />
              Global Network
            </Badge>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative rounded-2xl overflow-hidden mb-20">
          <img
            src="https://images.pexels.com/photos/5028927/pexels-photo-5028927.jpeg"
            alt="Luxury Property"
            className="w-full h-96 object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="text-center text-white">
              <h2 className="text-3xl font-display font-bold mb-4">
                25 Years of Excellence
              </h2>
              <p className="text-xl">
                Trusted by luxury property owners worldwide
              </p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="font-semibold mb-2">{stat.label}</div>
                <div className="text-sm text-muted-foreground">
                  {stat.description}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <Card className="bg-primary text-white">
            <CardContent className="p-8">
              <Target className="w-12 h-12 text-gold mb-6" />
              <h2 className="text-2xl font-display font-bold mb-4">
                Our Mission
              </h2>
              <p className="text-white/90 leading-relaxed">
                To provide exceptional real estate services that exceed our
                clients' expectations while maintaining the highest standards of
                integrity, professionalism, and market expertise. We are
                committed to building lasting relationships and creating
                positive impacts in the communities we serve.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-secondary">
            <CardContent className="p-8">
              <Zap className="w-12 h-12 text-primary mb-6" />
              <h2 className="text-2xl font-display font-bold mb-4">
                Our Vision
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                To be the world's most trusted and innovative luxury real estate
                company, setting new standards for client service and market
                expertise. We envision a future where every real estate
                transaction is a seamless, enjoyable experience that creates
                lasting value for our clients and communities.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide every decision we make and every
              interaction we have
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-6">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${value.color}`}
                  >
                    <value.icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-semibold text-lg mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-muted-foreground">
              25 years of growth, innovation, and excellence
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-primary/20"></div>
              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-center ${index % 2 === 0 ? "justify-start" : "justify-end"}`}
                  >
                    <div
                      className={`w-full max-w-md ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}
                    >
                      <Card className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                          <div className="text-2xl font-bold text-primary mb-2">
                            {item.year}
                          </div>
                          <h3 className="font-semibold text-lg mb-2">
                            {item.title}
                          </h3>
                          <p className="text-muted-foreground">
                            {item.description}
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">
              Meet Our Leadership Team
            </h2>
            <p className="text-lg text-muted-foreground">
              Award-winning professionals dedicated to your success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {team.map((member) => (
              <Card
                key={member.id}
                className="hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-24 h-24 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-1">
                        {member.name}
                      </h3>
                      <p className="text-primary font-medium mb-3">
                        {member.role}
                      </p>
                      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                        {member.bio}
                      </p>

                      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                        <div>
                          <div className="font-semibold text-gold">
                            {member.experience}
                          </div>
                          <div className="text-muted-foreground">
                            Experience
                          </div>
                        </div>
                        <div>
                          <div className="font-semibold text-gold">
                            {member.sales}
                          </div>
                          <div className="text-muted-foreground">
                            Career Sales
                          </div>
                        </div>
                      </div>

                      <div className="mb-4">
                        <div className="font-medium text-sm mb-2">
                          Education
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {member.education}
                        </div>
                      </div>

                      <div className="mb-4">
                        <div className="font-medium text-sm mb-2">
                          Specialties
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {member.specialties.map((specialty, index) => (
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

                      <div>
                        <div className="font-medium text-sm mb-2">
                          Certifications
                        </div>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          {member.certifications.map((cert, index) => (
                            <li key={index} className="flex items-center">
                              <CheckCircle className="w-3 h-3 text-gold mr-1" />
                              {cert}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive real estate solutions for every need
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">
              Awards & Recognition
            </h2>
            <p className="text-lg text-muted-foreground">
              Industry recognition for our excellence and service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {achievements.map((achievement, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-4">
                  <Award className="w-8 h-8 text-gold mx-auto mb-2" />
                  <p className="text-sm font-medium">{achievement}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <Card className="bg-primary text-white">
          <CardContent className="p-12 text-center">
            <h2 className="text-2xl lg:text-3xl font-display font-bold mb-4">
              Ready to Experience the EstateFlow Difference?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join hundreds of satisfied clients who have trusted us with their
              most important real estate decisions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gold hover:bg-gold-600 text-black font-semibold"
              >
                <Users className="w-5 h-5 mr-2" />
                Meet Our Team
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-primary"
              >
                <Home className="w-5 h-5 mr-2" />
                View Properties
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
