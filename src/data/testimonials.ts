export type Testimonial = {
  name: string;
  city: string;
  rating: number;
  text: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Ayesha K.",
    city: "Lahore",
    rating: 5,
    text: "The fabric quality is genuinely premium and delivery was fast. The black midi dress is now my go-to for every event.",
  },
  {
    name: "Bilal R.",
    city: "Karachi",
    rating: 5,
    text: "Ordered two shirts and the fit is perfect. Loved that I could pay cash on delivery — smooth experience overall.",
  },
  {
    name: "Hina M.",
    city: "Islamabad",
    rating: 4,
    text: "Beautiful tan crossbody bag, exactly like the pictures. Packaging felt luxurious. Will order again.",
  },
  {
    name: "Usman T.",
    city: "Faisalabad",
    rating: 5,
    text: "Express has become my default for everyday wear. Great prices, honest stock status, and quick support on WhatsApp.",
  },
];
