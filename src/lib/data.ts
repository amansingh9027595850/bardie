import {
	Droplets,
	Eye,
	Facebook,
	Footprints,
	Hand,
	Instagram,
	Mail,
	MapPin,
	MessageSquare,
	PenTool,
	Phone,
	Scissors,
	Sparkles,
	Wand2,
} from "lucide-react";

export const ABOUT_CONFIG = {
	whatsapp: {
		number: "919634633483",
		message:
			"Hi, I'd like to book a beauty experience with PRIARA school Of beauty and salon. Please let me know about your services and available slots.",
	},
	story: {
		badge: "Our Story",
		title: "More Than Just a",
		titleHighlight: "Role",
		paragraphs: [
			"Founded in 2019 as a women-only salon, our space was born from a simple yet powerful thought: every woman is more than just her roles.",
			"At PRIARA school Of beauty and salon, we don't just offer services – we offer experiences that remind every woman of her true worth.",
		],
		promise: "You are beautiful. You are strong. You are worth it.",
		image: "/images/about/about1.jpg",
	},
	founder: {
		badge: "Founder's Vision",
		title: "Beauty is Not Vanity —",
		titleHighlight: "It's Self-Love",
		subtitle:
			"Our founder, Arohii, envisioned a place where women could reconnect with their inner spark and rediscover their confidence.",
		image: "/images/about/arohi.jpg",
		name: "Arohii",
		role: "Founder & Visionary",
		services: [
			"Glam makeovers that transform",
			"Relaxing facials for rejuvenation",
			"Self-makeup courses for empowerment",
			"Personalized beauty experiences",
		],
	},
	mission: {
		badge: "Our Mission",
		title: "Empowering Women Through",
		titleHighlight: "Self-Love",
		description:
			"To create a sanctuary where every woman can reconnect with her inner spark and remember that she is beautiful, strong, and worth it.",
		image: "/images/about/about2.jpg",
	},
	values: {
		badge: "What We Believe In",
		title: "Our Core",
		titleHighlight: "Values",
		subtitle: "The principles that guide every experience we create",
		items: [
			{
				title: "Self-Love First",
				description:
					"Beauty is not vanity — it's self-love. We help you reconnect with your inner spark.",
				icon: "HeartHandshake",
				color: "bg-barbie-blush/10 border-barbie-blush/30",
			},
			{
				title: "Women Empowerment",
				description:
					"Every woman is more than just her roles. She deserves love and pampering.",
				icon: "Gem",
				color: "bg-barbie-champagne/10 border-barbie-champagne/30",
			},
			{
				title: "Transformative Experiences",
				description:
					"We create experiences that remind you of your worth and beauty.",
				icon: "Wand2",
				color: "bg-barbie-soft/10 border-barbie-soft/30",
			},
			{
				title: "Personal Growth",
				description:
					"We empower you with skills and confidence through our services.",
				icon: "Sprout",
				color: "bg-barbie-lavender/10 border-barbie-lavender/30",
			},
		],
	},
};

export const SERVICES_CONFIG = {
	header: {
		title: "Luxury Beauty",
		titleHighlight: "Experiences",
		subtitle:
			"Indulge in our premium beauty services designed to enhance your natural radiance and boost your confidence with the magic of PRIARA school Of beauty and salon",
	},
	whatsapp: {
		number: "919634633483",
		messageTemplate: (service: string) =>
			`Hi, I'd like to book an appointment for ${service} service at PRIARA school Of beauty and salon. Please let me know available slots.`,
	},
	cta: {
		text: "Ready to transform your look?",
		button: "Book Now",
	},
};

export const SERVICES_LIST = [
	{
		icon: Scissors,
		title: "Hair",
		subtitle: "Transform Your Tresses with Expert Hair Services",
		description:
			"From stylish haircuts to luxurious hair treatments, our salon brings life back to your locks. Whether it's a chic bob, long layers, hair spa, smoothening, keratin, or global coloring – we offer personalized hair solutions tailored to your face shape, hair type, and lifestyle.",
		image: "/images/service/hair.avif?auto=compress&cs=tinysrgb&w=600",
		features: [
			"Stylish Haircuts",
			"Hair Spa",
			"Keratin Treatment",
			"Global Coloring",
			"Smoothening",
		],
	},
	{
		icon: Droplets,
		title: "Skin",
		subtitle: "Reveal Your Natural Glow",
		description:
			"We believe great makeup begins with great skin. Our skin treatments focus on deep cleansing, hydration, and repair. From instant glow facials to advanced skin therapies like dermaplaning, hydra facials, and pigmentation treatments, we use premium products and expert techniques.",
		image: "/images/service/skin.jpeg?auto=compress&cs=tinysrgb&w=600",
		features: [
			"Glow Facials",
			"Dermaplaning",
			"Hydra Facials",
			"Pigmentation Care",
			"Deep Cleansing",
		],
	},
	{
		icon: Wand2,
		title: "Makeup",
		subtitle: "Flawless Makeup for Every Occasion",
		description:
			"At PRIARA school Of beauty and salon by Arohii Kunj, we turn your vision into reality with customized makeup looks – from soft glam and bold bridal to natural no-makeup styles. We specialize in bridal, engagement, party, and reception makeup, using high-end products for long-lasting results.",
		image: "/images/service/makeup.jpg?auto=compress&cs=tinysrgb&w=600",
		features: [
			"Bridal Makeup",
			"Party Looks",
			"Soft Glam",
			"Bold Styles",
			"Long-lasting Finish",
		],
	},
	{
		icon: Sparkles,
		title: "Nail Extensions",
		subtitle: "Perfect Nails. Every Time.",
		description:
			"Elevate your look with beautifully designed nail extensions. Choose from classy French tips, ombré nails, 3D nail art, or gel polish. Whether you want minimal elegance or bold drama, our nail experts ensure precision, hygiene, and long-lasting results.",
		image: "/images/service/nailextension.avif?auto=compress&cs=tinysrgb&w=600",
		features: [
			"French Tips",
			"Ombré Design",
			"3D Nail Art",
			"Gel Polish",
			"Custom Designs",
		],
	},
	{
		icon: Eye,
		title: "Lash Extensions",
		subtitle: "Wake Up with Beautiful Lashes",
		description:
			"Say goodbye to mascara! Our lash extension services give your eyes a fuller, lifted, and naturally glamorous look. From classic to volume lashes, we create styles tailored to your eye shape and preferences, ensuring comfort and retention.",
		image: "/images/service/lashextension.avif?auto=compress&cs=tinysrgb&w=600",
		features: [
			"Classic Lashes",
			"Volume Lashes",
			"Custom Styles",
			"Waterproof",
			"Natural Look",
		],
	},
	{
		icon: PenTool,
		title: "Permanent Makeup",
		subtitle: "Beauty that Lasts",
		description:
			"Enhance your features with our advanced permanent makeup services. From microblading for fuller brows to lip tinting and eyeliner tattoos – we use certified pigments and hygienic techniques to give you a natural, semi-permanent enhancement.",
		image:
			"/images/service/permanent-makeup.avif?auto=compress&cs=tinysrgb&w=600",
		features: [
			"Microblading",
			"Lip Tinting",
			"Eyeliner Tattoo",
			"Certified Pigments",
			"Semi-permanent",
		],
	},
];

export const PRE_BRIDAL_SERVICES = [
	{
		key: "facial",
		title: "Facial Glow",
		subtitle: "Skin Image / Vitamin C / O3+ / Hydra",
		icon: Sparkles,
		image: "/images/pre-bridal/facial.avif",
	},
	{
		key: "hairspa",
		title: "Hair Spa",
		subtitle: "Matrix / L'Oréal / Moroccan",
		icon: Droplets,
		image: "/images/pre-bridal/hair-spa.avif?auto=compress&cs=tinysrgb&w=600",
	},
	{
		key: "manicure",
		title: "Manicure",
		subtitle: "Aroma / Kenpeki",
		icon: Hand,
		image: "/images/pre-bridal/manicure.avif?auto=compress&cs=tinysrgb&w=600",
	},
	{
		key: "pedicure",
		title: "Pedicure",
		subtitle: "Aroma / Kenpeki",
		icon: Footprints,
		image: "/images/pre-bridal/pedicure.avif?auto=compress&cs=tinysrgb&w=600",
	},
	{
		key: "nails",
		title: "Nail Extensions",
		subtitle: "Elegant tips & art",
		icon: Sparkles,
		image: "/images/service/nailextension.avif?auto=compress&cs=tinysrgb&w=600",
	},
];

export const PRE_BRIDAL_PACKAGES = [
	{
		name: "Silver Glow",
		price: 5999,
		mrp: 8800,
		items: [
			"Vitamin C Glow Facial",
			"D-Tan / Bleach",
			"Full Body Wax (Honey)",
			"Full Body Polishing",
			"Aroma Pedicure",
			"Aroma Manicure",
			"Matrix Hair Spa",
		],
		tag: "Best for a quick glow",
		message:
			"Hi PRIARA school Of beauty and salon, I'm interested in the Silver Glow Package. Can you tell me more about it?",
	},
	{
		name: "Gold Elegance",
		price: 8999,
		mrp: 12800,
		items: [
			"O3+ Bridal Glow Facial",
			"D-Tan / Bleach",
			"Full Body Wax (Rica)",
			"Body Polishing",
			"Pedicure",
			"Manicure",
			"L'Oréal Hair Spa",
			"Thread Work",
			"Nail Extensions",
		],
		tag: "Most popular",
		message:
			"Hi PRIARA school Of beauty and salon, I'm interested in the Gold Elegance Package. Can you tell me more about it?",
	},
	{
		name: "Platinum Luxury",
		price: 11999,
		mrp: 14000,
		items: [
			"Hydra Facial",
			"Full Body Wax (Rica)",
			"Body Polishing",
			"Kenpeki Manicure",
			"Kenpeki Pedicure",
			"Moroccan Hair Spa",
			"Nail Extensions",
			"Thread Work",
		],
		tag: "All-out premium",
		message:
			"Hi PRIARA school Of beauty and salon, I'm interested in the Platinum Luxury Package. Can you tell me more about it?",
	},
];

export const FOOTER_DATA = {
	brand: {
		name: "PRIARA school Of beauty and salon",
		tagline: "",
		description:
			"Where luxury meets expertise. Elevating beauty through exceptional service and professional education since 2026.",
		logo: "/images/logo-main.webp",
	},
	social: [
		{
			name: "Instagram",
			icon: Instagram,
			url: "https://www.instagram.com/barbieeglam_salon_by_arohikunj?igsh=MWVvMGI1MmVrb2ZrdA%3D%3D&utm_source=qr",
		},
		{
			name: "Facebook",
			icon: Facebook,
			url: "https://www.facebook.com/people/Barbiee-Glam-Salon-and-Academy/100064041245048/",
		},
	],
	contact: [
		{
			icon: Phone,
			primary: "+919634633483",
			secondary: "Main Line",
			action: () => window.open("tel:+919634633483", "_blank"),
		},
		{
			icon: Mail,
			primary: "barbieedollsalon@gmail.com",
			secondary: "General Inquiries",
			action: () => window.open("mailto:barbieedollsalon@gmail.com", "_blank"),
		},
		{
			icon: MapPin,
			primary: "Vikram Tower, Upper Nathanpur",
			secondary: "Ring Road, Dehradun - 248001",
			action: () =>
				window.open(
					"https://maps.google.com/?q=Vikram+Tower+upper+NATHANPUR+ring+road+Dehradun",
					"_blank",
				),
		},
	],
	hours: {
		regular: {
			days: "Monday - Sunday",
			time: "10:00 AM - 8:00 PM",
		},
		note: "Extended hours available for special occasions",
	},
	links: [
		{ label: "Services", path: "/services" },
		{ label: "Courses", path: "/courses" },
		{ label: "About", path: "/about" },
		{ label: "Contact", path: "/contact" },
		{ label: "Gallery", path: "/#gallery" },
	],
	poweredBy: {
		name: "UnikArt",
		url: "https://unikart.in",
	},
};

export const SOCIAL_WIDGET_ITEMS = [
	{
		name: "Instagram",
		icon: Instagram,
		href: "https://www.instagram.com/barbieeglam_salon_by_arohikunj?igsh=MWVvMGI1MmVrb2ZrdA%3D%3D&utm_source=qr",
		bgColor: "bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400",
		hoverScale: "hover:scale-110",
	},
	{
		name: "Facebook",
		icon: Facebook,
		href: "https://www.facebook.com/people/Barbiee-Glam-Salon-and-Academy/100064041245048/",
		bgColor: "bg-blue-600",
		hoverScale: "hover:scale-110",
	},
	{
		name: "Call Now",
		icon: Phone,
		href: "tel:+919634633483",
		bgColor: "bg-green-500",
		hoverScale: "hover:scale-110 hover:rotate-12",
	},
	{
		name: "WhatsApp",
		icon: MessageSquare,
		href: "https://wa.me/919634633483",
		bgColor: "bg-emerald-500",
		hoverScale: "hover:scale-110",
	},
];

export const NAV_ITEMS = [
	{ label: "Home", path: "/" },
	{ label: "About", path: "/about" },
	{ label: "Services", path: "/services" },
	{ label: "Courses", path: "/courses" },
	{ label: "Pre-Bridal", path: "/pre-bridal" },
	{ label: "Gallery", path: "/#gallery" },
	{ label: "Contact", path: "/contact" },
];

export const COURSE_HEADER_CONFIG = {
	homepage: {
		badge: "Professional Training",
		title: "Master the Art of",
		titleHighlight: "Beauty Excellence",
		subtitle:
			"Transform your passion into expertise with our comprehensive beauty courses designed for the modern woman",
	},
	full: {
		badge: "Professional Training",
		title: "Discover Your",
		titleHighlight: "Beauty Potential",
		subtitle:
			"Learn the secrets of beauty with our expertly crafted courses. From beginner-friendly workshops to advanced professional techniques, we'll guide you on your journey to mastery.",
	},
};

export const COURSE_SECTION_CONFIG = {
	whatsapp: {
		number: "919634633483",
		consultationMessage:
			"Hello, I would like to book a free consultation. Could you please provide more information?",
	},
	video: {
		path: "/images/courses/makeup.mp4",
	},
	cta: {
		title: "Ready to Start Your Beauty Career?",
		subtitle:
			"Join our community of beauty enthusiasts and transform your passion into professional expertise",
		buttons: {
			consultation: "Book Free Consultation",
			video: "Watch a Glam Makeover",
		},
	},
};
