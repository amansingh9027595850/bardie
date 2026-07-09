import { motion } from "framer-motion";
import { ArrowRight, Heart } from "lucide-react";
import type React from "react";
import { ParallaxHero } from "./parallex-hero";

export function AboutHero() {
	const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
		e.preventDefault();
		const targetId = e.currentTarget.getAttribute("href");
		if (!targetId) return;
		const targetElement = document.querySelector(targetId);

		if (targetElement) {
			targetElement.scrollIntoView({
				behavior: "smooth",
				block: "start",
			});
		}
	};

	return (
		<ParallaxHero
			title="Where Beauty"
			subtitle="Meets Artistry"
			description="Transform your look with our expert stylists who combine passion, precision, and the latest trends to create stunning results that reflect your unique personality."
			backgroundImage="/images/hero/contact-hero.jpg"
			badge="Our Story"
		>
			<div className="flex flex-wrap gap-3">
				<a href="#our-mission" onClick={handleSmoothScroll}>
					<motion.button
						type="button"
						className="bg-barbie-bg hover:bg-barbie-text text-white px-6 py-2.5 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 group text-sm"
						whileHover={{ scale: 1.05, y: -2 }}
						whileTap={{ scale: 0.95 }}
					>
						<Heart className="h-4 w-4" />
						<span>Our Mission</span>
						<ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
					</motion.button>
				</a>
			</div>
		</ParallaxHero>
	);
}
