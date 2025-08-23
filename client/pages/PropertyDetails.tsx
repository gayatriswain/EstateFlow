import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  MapPin,
  Bed,
  Bath,
  Square,
  Star,
  Heart,
  Share2,
  Calendar,
  Phone,
  Mail,
  Car,
  Wifi,
  Waves,
  Trees,
  Camera,
  Video,
} from "lucide-react";

export default function PropertyDetails() {
  const { id } = useParams();
  const [isLiked, setIsLiked] = useState(false);

  // Mock property data - in a real app this would come from an API
  const property = {
    id: id || "1",
    title: "Modern Luxury Villa",
    location: "1234 Beverly Hills Drive, Beverly Hills, CA 90210",
    price: "$2,850,000",
    images: [
      "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg",
      "https://images.pexels.com/photos/5028927/pexels-photo-5028927.jpeg",
      "https://images.pexels.com/photos/33543638/pexels-photo-33543638.jpeg",
      "https://images.pexels.com/photos/14384535/pexels-photo-14384535.jpeg",
    ],
    beds: 5,
    baths: 4,
    sqft: "4,200",
    lotSize: "0.5 acres",
    yearBuilt: "2019",
    type: "Villa",
    status: "For Sale",
    rating: 4.9,
    description:
      "Stunning modern villa nestled in the prestigious Beverly Hills area. This architectural masterpiece features soaring ceilings, floor-to-ceiling windows, and an open-concept design that seamlessly blends indoor and outdoor living. The gourmet kitchen boasts top-of-the-line appliances and a large island perfect for entertaining.",
    features: [
      "Swimming Pool",
      "Garden",
      "3-Car Garage",
      "Smart Home Technology",
      "Wine Cellar",
      "Home Theater",
      "Gym",
      "Chef's Kitchen",
    ],
    amenities: [
      "Central Air Conditioning",
      "Hardwood Floors",
      "Fireplace",
      "Walk-in Closets",
      "Security System",
      "Laundry Room",
      "Storage Space",
      "High-Speed Internet",
    ],
    agent: {
      name: "Sarah Johnson",
      phone: "(555) 123-4567",
      email: "sarah@estateflow.com",
      image:
        "https://images.pexels.com/photos/8815915/pexels-photo-8815915.jpeg",
    },
  };

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6" asChild>
          <Link to="/properties">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Properties
          </Link>
        </Button>

        {/* Property Header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <Badge className="bg-primary text-white">{property.status}</Badge>
              <Badge variant="outline">{property.type}</Badge>
            </div>
            <h1 className="text-3xl lg:text-4xl font-display font-bold mb-2">
              {property.title}
            </h1>
            <div className="flex items-center text-muted-foreground mb-4">
              <MapPin className="w-5 h-5 mr-2" />
              <span>{property.location}</span>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center">
                <Bed className="w-4 h-4 mr-1" />
                {property.beds} beds
              </div>
              <div className="flex items-center">
                <Bath className="w-4 h-4 mr-1" />
                {property.baths} baths
              </div>
              <div className="flex items-center">
                <Square className="w-4 h-4 mr-1" />
                {property.sqft} sqft
              </div>
              <div className="flex items-center">
                <Star className="w-4 h-4 mr-1 text-gold fill-current" />
                {property.rating}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-4">
            <div className="text-right">
              <div className="text-3xl lg:text-4xl font-bold text-primary">
                {property.price}
              </div>
              <div className="text-muted-foreground">
                Est. $
                {Math.round(
                  (parseInt(property.price.replace(/[$,]/g, "")) * 0.004) /
                    1000,
                )}
                K/month
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsLiked(!isLiked)}
              >
                <Heart
                  className={`w-4 h-4 ${isLiked ? "fill-current text-red-500" : ""}`}
                />
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Camera className="w-4 h-4 mr-2" />
                Photos
              </Button>
              <Button variant="outline" size="sm">
                <Video className="w-4 h-4 mr-2" />
                Tour
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 lg:col-span-1">
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="w-full h-96 object-cover rounded-lg"
                />
              </div>
              <div className="hidden lg:grid grid-cols-1 gap-4">
                {property.images.slice(1, 3).map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${property.title} ${index + 2}`}
                    className="w-full h-[182px] object-cover rounded-lg"
                  />
                ))}
              </div>
            </div>

            {/* Property Details Tabs */}
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="description">Description</TabsTrigger>
                <TabsTrigger value="features">Features</TabsTrigger>
                <TabsTrigger value="details">Details</TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-4">
                    About This Property
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {property.description}
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="features" className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-4">
                    Property Features
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {property.features.map((feature, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4">Amenities</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {property.amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-2 h-2 bg-gold rounded-full mr-3"></div>
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="details" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">
                      Property Details
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Property Type
                        </span>
                        <span className="font-medium">{property.type}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Year Built
                        </span>
                        <span className="font-medium">
                          {property.yearBuilt}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Lot Size</span>
                        <span className="font-medium">{property.lotSize}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Square Feet
                        </span>
                        <span className="font-medium">{property.sqft}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-4">
                      Additional Info
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Bedrooms</span>
                        <span className="font-medium">{property.beds}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Bathrooms</span>
                        <span className="font-medium">{property.baths}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Parking</span>
                        <span className="font-medium">3-Car Garage</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Status</span>
                        <Badge variant="outline">{property.status}</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Agent Card */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Contact Agent</h3>
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={property.agent.image}
                    alt={property.agent.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-medium">{property.agent.name}</div>
                    <div className="text-sm text-muted-foreground">
                      Licensed Agent
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <Button className="w-full">
                    <Phone className="w-4 h-4 mr-2" />
                    {property.agent.phone}
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Mail className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Tour
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Mortgage Calculator */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">
                  Estimate Monthly Payment
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">
                      Loan Amount
                    </label>
                    <div className="text-2xl font-bold text-primary">
                      $
                      {(
                        parseInt(property.price.replace(/[$,]/g, "")) * 0.8
                      ).toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      20% down payment
                    </div>
                  </div>
                  <div className="text-center p-4 bg-primary/5 rounded-lg">
                    <div className="text-sm text-muted-foreground">
                      Estimated Monthly Payment
                    </div>
                    <div className="text-xl font-bold">
                      $
                      {Math.round(
                        parseInt(property.price.replace(/[$,]/g, "")) * 0.004,
                      ).toLocaleString()}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      *Principal & Interest only
                    </div>
                  </div>
                  <Button variant="outline" className="w-full">
                    Get Pre-Approved
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
