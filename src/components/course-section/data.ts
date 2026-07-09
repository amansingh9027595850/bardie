import {
	Camera,
	Droplets,
	Eye,
	Gem,
	GraduationCap,
	LayoutGrid,
	Palette,
	Scissors,
	Sparkles,
} from "lucide-react";
import type { Course, Filter } from "./types";

export const courses: Course[] = [
	{
		icon: Palette,
		title: "Basic to Advanced Makeup Course",
		description:
			"Master everything from fundamentals to high-glam makeup. Perfect for aspiring artists with hands-on real model practice.",
		duration: "Flexible",
		level: "All Levels",
		category: "makeup",
		image:
			"/images/courses/makeup-basic-advance.jpg?height=400&width=600&text=Makeup+Mastery",
		includes: [
			"Skin Prep & Product Knowledge",
			"Contouring & Eye Looks",
			"Bridal & HD Makeup",
			"Airbrush Techniques",
			"Industry Certification",
		],
		rating: "4.9",
		popular: true,
		color: "from-barbie-bg to-barbie-accent",
	},
	{
		icon: Gem,
		title: "21-Day Advanced Professional Course",
		description:
			"Intensive bridal-focused program with advanced techniques like color correction, cut-crease, and waterproof HD makeup.",
		duration: "21 Days",
		level: "Advanced",
		category: "makeup",
		image:
			"/images/courses/makeup2.avif?height=400&width=600&text=Advanced+Bridal",
		includes: [
			"Advanced Color Correction",
			"Cut-Crease & Smokey Eyes",
			"Celebrity Makeup Styles",
			"Flawless Base Creation",
			"Pro Certification",
		],
		rating: "5.0",
		featured: true,
		color: "from-barbie-text to-barbie-bg",
	},
	{
		icon: Camera,
		title: "2-Day Self Makeup Course",
		description:
			"Fun workshop to master your own makeup! From everyday natural looks to party-ready glam with provided tools.",
		duration: "2 Days",
		level: "Beginner",
		category: "personal",
		image:
			"/images/courses/self-makeup.avif?height=400&width=600&text=Self+Makeup+Workshop",
		includes: [
			"Personal Grooming Skills",
			"Base & Contouring",
			"Eye Makeup Techniques",
			"Tools & Products Provided",
			"Take-home Kit",
		],
		rating: "4.8",
		color: "from-barbie-accent to-barbie-soft",
	},
	{
		icon: Sparkles,
		title: "Nail Extensions Course",
		description:
			"Learn acrylic, gel, French, ombré techniques. From shaping to trending nail art for salon or freelance work.",
		duration: "Flexible",
		level: "All Levels",
		category: "nails",
		image:
			"/images/courses/nail.jpg?height=400&width=600&text=Nail+Art+Mastery",
		includes: [
			"Acrylic & Gel Techniques",
			"French & Ombré Styles",
			"Trending Nail Art",
			"Hygiene Protocols",
			"Practice-Based Learning",
		],
		rating: "4.7",
		color: "from-accent-gold to-barbie-text",
	},
	{
		icon: Eye,
		title: "Lash Extension Course",
		description:
			"Master volume, classic, and hybrid lash techniques with safe application, removal, and professional client handling.",
		duration: "5 Days",
		level: "Professional",
		category: "lashes",
		image: "/images/courses/lash.jpg?height=400&width=600&text=Lash+Extensions",
		includes: [
			"Lash Mapping Techniques",
			"Volume & Classic Methods",
			"Safe Application & Removal",
			"Aftercare Protocols",
			"Client Consultation",
		],
		rating: "4.9",
		color: "from-barbie-bg to-deep-purple",
	},
	{
		icon: Droplets,
		title: "Skin Treatment Course",
		description:
			"Understand skin types, concerns, and treatment protocols. Covers facials, hydra treatments, and pigmentation care.",
		duration: "Flexible",
		level: "Intermediate",
		category: "skincare",
		image:
			"/images/courses/skin-treatment.avif?height=400&width=600&text=Skincare+Specialist",
		includes: [
			"Skin Analysis & Theory",
			"Facial Treatments",
			"Hydra Facial Techniques",
			"Pigmentation Solutions",
			"Product Usage",
		],
		rating: "4.8",
		color: "from-sage-green to-barbie-accent",
	},
	{
		icon: Scissors,
		title: "Hair Styling & Treatment Course",
		description:
			"Master hairstyling, bridal buns, blow-drying, ironing, and treatments like spa, keratin, and coloring for full transformations.",
		duration: "Flexible",
		level: "All Levels",
		category: "hair",
		image:
			"/images/courses/hair.jpg?height=400&width=600&text=Hair+Styling+Course",
		includes: [
			"Styling Basics & Tools",
			"Bridal Buns & Updos",
			"Blow-dry & Ironing Skills",
			"Spa & Keratin Treatments",
			"Coloring & Smoothing",
		],
		rating: "4.8",
		color: "from-deep-purple to-barbie-bg",
	},
	{
		icon: GraduationCap,
		title: "Complete Cosmetology Course",
		description:
			"All-in-one professional course covering makeup, hair, skin, nails, lashes, and salon management for certified cosmetologists.",
		duration: "3 to 6 Months",
		level: "Professional",
		category: "cosmetology",
		image:
			"/images/courses/cosmetology.jpg?height=400&width=600&text=Cosmetology+Program",
		includes: [
			"Makeup & Hair Styling",
			"Skin & Nail Treatments",
			"Lashes & Salon Management",
			"Hands-on Practical Training",
			"Full Cosmetology Certification",
		],
		rating: "5.0",
		featured: true,
		popular: true,
		color: "from-barbie-accent to-accent-gold",
	},
];

export const filters: Filter[] = [
	{ id: "all", label: "All Courses", icon: LayoutGrid },
	{ id: "makeup", label: "Makeup", icon: Palette },
	{ id: "skincare", label: "Skincare", icon: Droplets },
	{ id: "nails", label: "Nails", icon: Sparkles },
	{ id: "lashes", label: "Lashes", icon: Eye },
	{ id: "personal", label: "Personal", icon: Camera },
	{ id: "hair", label: "Hair", icon: Scissors },
	{ id: "cosmetology", label: "Cosmetology", icon: GraduationCap },
];
