import { PropertyProps } from "@/interfaces";


export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
   {
    name: "Ocean View Apartment",
    image: "https://source.unsplash.com/random/800x600?beach,apartment",
    rating: 4.8,
    address: {
      city: "Accra",
      country: "Ghana",
    },
    description:
      "Experience luxury at its finest with breathtaking views of the ocean and modern amenities.",
    category: ["WiFi", "Air Conditioning", "Kitchen", "Swimming Pool"],
    price: 150,
    reviews: [
      {
        name: "Sarah Johnson",
        avatar: "https://randomuser.me/api/portraits/women/45.jpg",
        rating: 5,
        comment: "Amazing experience! I would definitely book again.",
      },
      {
        name: "Michael Brown",
        avatar: "https://randomuser.me/api/portraits/men/32.jpg",
        rating: 4,
        comment: "Beautiful view and clean rooms. Slightly pricey but worth it.",
      },
    ],
  },
];
