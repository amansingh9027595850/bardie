"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { ParallaxHero } from "../parallex-hero";

export function ContactHero() {
	return (
		<ParallaxHero
			title="Get in"
			subtitle="Touch"
			description="Ready to begin your beauty journey? Contact us today to book your appointment or learn more about our courses. We're here to help you shine."
			backgroundImage="/images/hero/contact-hero.jpg?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
			badge="Contact Us"
		>
			<div className="flex flex-wrap gap-3">
				<a href="tel:+919634633483">
					<motion.button
						type="button"
						className="bg-barbie-bg hover:bg-barbie-text text-white px-6 py-2.5 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 group text-sm"
						whileHover={{ scale: 1.05, y: -2 }}
						whileTap={{ scale: 0.95 }}
					>
						<Phone className="h-4 w-4" />
						<span>Call Now</span>
						<ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
					</motion.button>
				</a>

				<a
					href="https://maps.google.com/?q=Vikram+Tower+upper+NATHANPUR+ring+road+Dehradun"
					target="_blank"
					rel="noopener noreferrer"
				>
					<motion.button
						type="button"
						className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border border-white/30 px-6 py-2.5 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 group text-sm"
						whileHover={{ scale: 1.05, y: -2 }}
						whileTap={{ scale: 0.95 }}
					>
						<MapPin className="h-4 w-4" />
						<span>Visit Us</span>
						<ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
					</motion.button>
				</a>
			</div>
		</ParallaxHero>
	);
}
