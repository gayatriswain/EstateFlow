import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Filter,
  Grid,
  List,
  MapPin,
  Bed,
  Bath,
  Square,
  Star,
  Heart,
  ArrowRight,
} from "lucide-react";

export default function Properties() {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("newest");

  const properties = [
    {
      id: 1,
      title: "Modern Luxury Villa",
      location: "Beverly Hills, CA",
      price: "$2,850,000",
      image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg",
      beds: 5,
      baths: 4,
      sqft: "4,200",
      type: "Villa",
      status: "For Sale",
      rating: 4.9,
      features: ["Pool", "Garden", "Garage"],
      listedDate: "2024-01-15",
    },
    {
      id: 2,
      title: "Downtown Penthouse",
      location: "Manhattan, NY",
      price: "$5,200,000",
      image:
        "https://images.pexels.com/photos/8572163/pexels-photo-8572163.jpeg",
      beds: 3,
      baths: 3,
      sqft: "2,800",
      type: "Penthouse",
      status: "For Sale",
      rating: 4.8,
      features: ["City View", "Balcony", "Concierge"],
      listedDate: "2024-01-10",
    },
    {
      id: 3,
      title: "Seaside Contemporary",
      location: "Malibu, CA",
      price: "$3,750,000",
      image:
        "https://images.pexels.com/photos/14384535/pexels-photo-14384535.jpeg",
      beds: 4,
      baths: 3,
      sqft: "3,500",
      type: "House",
      status: "For Sale",
      rating: 4.9,
      features: ["Ocean View", "Deck", "Beach Access"],
      listedDate: "2024-01-08",
    },
    {
      id: 4,
      title: "Monaco Marina Residence",
      location: "Monaco, MC",
      price: "$6,500,000",
      image:
        "https://images.pexels.com/photos/18341129/pexels-photo-18341129.jpeg",
      beds: 4,
      baths: 4,
      sqft: "3,800",
      type: "Residence",
      status: "For Sale",
      rating: 4.8,
      features: ["Marina View", "Yacht Access", "Concierge"],
      listedDate: "2024-01-05",
    },
    {
      id: 5,
      title: "Luxury Pool Villa",
      location: "Miami, FL",
      price: "$4,200,000",
      image:
        "https://images.pexels.com/photos/5028927/pexels-photo-5028927.jpeg",
      beds: 5,
      baths: 4,
      sqft: "4,500",
      type: "Villa",
      status: "For Sale",
      rating: 4.9,
      features: ["Infinity Pool", "Ocean View", "Modern Design"],
      listedDate: "2024-01-03",
    },
    {
      id: 6,
      title: "Contemporary Family Home",
      location: "Westfield, NJ",
      price: "$1,250,000",
      image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg",
      beds: 4,
      baths: 3,
      sqft: "3,200",
      type: "House",
      status: "For Sale",
      rating: 4.5,
      features: ["Large Yard", "2-Car Garage", "Updated Kitchen"],
      listedDate: "2024-01-01",
    },
    {
      id: 7,
      title: "Luxury Kitchen Estate",
      location: "Napa Valley, CA",
      price: "$5,800,000",
      image:
        "https://images.pexels.com/photos/33543638/pexels-photo-33543638.jpeg",
      beds: 6,
      baths: 5,
      sqft: "5,500",
      type: "Estate",
      status: "For Sale",
      rating: 4.9,
      features: ["Gourmet Kitchen", "Wine Cellar", "Vineyard Views"],
      listedDate: "2023-12-28",
    },
    {
      id: 8,
      title: "Beachfront Paradise",
      location: "Hamptons, NY",
      price: "$7,200,000",
      image:
        "https://images.pexels.com/photos/14384535/pexels-photo-14384535.jpeg",
      beds: 5,
      baths: 4,
      sqft: "4,800",
      type: "Beach House",
      status: "For Sale",
      rating: 5.0,
      features: ["Private Beach", "Deck", "Panoramic Views"],
      listedDate: "2023-12-25",
    },
    {
      id: 9,
      title: "City View Penthouse",
      location: "Chicago, IL",
      price: "$3,200,000",
      image:
        "https://images.pexels.com/photos/8572163/pexels-photo-8572163.jpeg",
      beds: 3,
      baths: 3,
      sqft: "2,600",
      type: "Penthouse",
      status: "For Sale",
      rating: 4.7,
      features: ["Skyline Views", "Private Terrace", "High-End Finishes"],
      listedDate: "2023-12-20",
    },
  ];

  const PropertyCard = ({ property }: { property: (typeof properties)[0] }) => (
    <Card
      key={property.id}
      className="group hover:shadow-2xl transition-all duration-300 overflow-hidden"
    >
      <div className="relative overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4">
          <Badge className="bg-primary text-white">{property.status}</Badge>
        </div>
        <div className="absolute top-4 right-4 flex gap-2">
          <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
            <Heart className="w-4 h-4" />
          </Button>
          <div className="bg-white/90 rounded-full px-2 py-1 flex items-center">
            <Star className="w-3 h-3 text-gold fill-current mr-1" />
            <span className="text-xs font-semibold">{property.rating}</span>
          </div>
        </div>
      </div>

      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="font-display font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
              {property.title}
            </h3>
            <div className="flex items-center text-muted-foreground">
              <MapPin className="w-4 h-4 mr-1" />
              <span className="text-sm">{property.location}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xl font-bold text-primary">
              {property.price}
            </div>
            <Badge variant="outline" className="text-xs">
              {property.type}
            </Badge>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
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
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {property.features.slice(0, 3).map((feature, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {feature}
            </Badge>
          ))}
        </div>

        <Button className="w-full group" asChild>
          <Link to={`/property/${property.id}`}>
            View Details
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-display font-bold mb-6">
            Properties
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our extensive collection of luxury properties
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-card border rounded-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="text"
                placeholder="Search by location, property type, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="oldest">Oldest First</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <div className="flex border rounded-lg">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  className="rounded-r-none"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  className="rounded-l-none"
                  onClick={() => setViewMode("list")}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Summary */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-muted-foreground">
            Showing {properties.length} of 250+ properties
          </p>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              Results per page:
            </span>
            <Select defaultValue="12">
              <SelectTrigger className="w-20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="6">6</SelectItem>
                <SelectItem value="12">12</SelectItem>
                <SelectItem value="24">24</SelectItem>
                <SelectItem value="48">48</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Properties Grid */}
        <div
          className={`grid gap-8 mb-12 ${
            viewMode === "grid"
              ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-1"
          }`}
        >
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center">
          <div className="flex items-center gap-2">
            <Button variant="outline" disabled>
              Previous
            </Button>
            <Button variant="default" size="sm">
              1
            </Button>
            <Button variant="outline" size="sm">
              2
            </Button>
            <Button variant="outline" size="sm">
              3
            </Button>
            <Button variant="outline">Next</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
