import { College } from "@/types";

export const dummyCollegeMatches: College[] = [
  {
    id: "duke",
    name: "Duke University",
    slug: "duke-university",
    imageUrl: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=800&h=450&fit=crop",
    acceptanceRate: "6%",
    tuition: "$63,450",
    tagline: "Where ambition meets Southern charm",
    parentFitReason: "Strong pre-med and research opportunities with excellent career outcomes. High acceptance rates to top graduate programs.",
    studentFitReason: "Good for curious thinkers who want a tight-knit community with big school spirit.",
    richMedia: {
      youtubeTour: "https://youtube.com/watch?v=example1",
      tiktokPOV: "https://tiktok.com/@example1",
      testimonial: "https://example.com/testimonial1"
    },
    vibes: ["Within 50 miles", "Top tier engineering program", "National Football program"],
    academicProfiles: ["Strong academics", "Well-rounded"],
    priorities: ["Career outcomes", "Research opportunities"],
    size: "6,700 undergraduates"
  },
  {
    id: "vanderbilt",
    name: "Vanderbilt University",
    slug: "vanderbilt-university",
    imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&h=450&fit=crop",
    acceptanceRate: "7%",
    tuition: "$60,348",
    tagline: "Nashville's academic powerhouse",
    parentFitReason: "Excellent balance of academics and social life. Strong alumni network and career placement in multiple fields.",
    studentFitReason: "Lots of outdoorsy, chill people who also care about academics. Great music scene.",
    richMedia: {
      youtubeTour: "https://youtube.com/watch?v=example2",
      tiktokPOV: "https://tiktok.com/@example2",
      testimonial: "https://example.com/testimonial2"
    },
    vibes: ["Urban campus setting", "Strong music scene", "Division I athletics"],
    academicProfiles: ["Strong academics", "Well-rounded"],
    priorities: ["Social fit", "Career outcomes"],
    size: "7,100 undergraduates"
  },
  {
    id: "boston-college",
    name: "Boston College",
    slug: "boston-college",
    imageUrl: "https://images.unsplash.com/photo-1599687267812-35c05ff70ee9?w=800&h=450&fit=crop",
    acceptanceRate: "17%",
    tuition: "$62,950",
    tagline: "Jesuit excellence in the heart of Boston",
    parentFitReason: "Strong liberal arts foundation with excellent graduate school placement. Values-driven education with career focus.",
    studentFitReason: "Smaller, tight-knit community with big city access. Great for students who want both.",
    richMedia: {
      youtubeTour: "https://youtube.com/watch?v=example3",
      tiktokPOV: "https://tiktok.com/@example3",
      testimonial: "https://example.com/testimonial3"
    },
    vibes: ["Tight-knit community", "Big city access", "Values-driven education"],
    academicProfiles: ["Well-rounded", "Strong academics"],
    priorities: ["Values alignment", "Location"],
    size: "9,500 undergraduates"
  }
];