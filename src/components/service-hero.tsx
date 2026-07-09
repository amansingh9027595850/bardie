"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, Phone } from "lucide-react";
import { ParallaxHero } from "./parallex-hero";

export function ServicesHero() {
	const handleBookAppointment = () => {
		const phoneNumber = "919634633483";
		const message =
			"Hi, I'd like to book an appointment at PRIARA school Of beauty and salon. Please let me know available slots.";
		const encodedMessage = encodeURIComponent(message);
		const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
		window.open(whatsappUrl, "_blank");
	};

	return (
		<ParallaxHero
			title="Luxury Beauty"
			subtitle="Services"
			description="Indulge in our premium beauty services designed to enhance your natural radiance and boost your confidence with the magic of PRIARA school Of beauty and salon."
			backgroundImage="/images/hero/service-hero.jpg"
			badge="Signature Services"
		>
			<div className="flex flex-wrap gap-3">
				<motion.button
					type="button"
					onClick={handleBookAppointment}
					className="bg-barbie-bg hover:bg-barbie-text text-white px-6 py-2.5 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 group text-sm"
					whileHover={{ scale: 1.05, y: -2 }}
					whileTap={{ scale: 0.95 }}
				>
					<Calendar className="h-4 w-4" />
					<span>Book Appointment</span>
					<ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
				</motion.button>

				<a href="tel:+919634633483">
					<motion.button
						type="button"
						className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border border-white/30 px-6 py-2.5 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 group text-sm"
						whileHover={{ scale: 1.05, y: -2 }}
						whileTap={{ scale: 0.95 }}
					>
						<Phone className="h-4 w-4" />
						<span>Call Now</span>
						<ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
					</motion.button>
				</a>
			</div>
		</ParallaxHero>
	);
}
