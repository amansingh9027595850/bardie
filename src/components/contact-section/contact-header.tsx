"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { fadeInVariants } from "./animations";

interface ContactHeaderProps {
	isInView: boolean;
}

export function ContactHeader({ isInView }: ContactHeaderProps) {
	return (
		<motion.div
			className="text-center mb-16"
			variants={fadeInVariants}
			initial="hidden"
			animate={isInView ? "visible" : "hidden"}
		>
			{/* Badge */}
			<motion.div
				className="inline-flex items-center space-x-3 bg-white/90 backdrop-blur-sm rounded-full px-8 py-4 shadow-lg border border-barbie-soft/20 mb-8"
				initial={{ opacity: 0, scale: 0.8 }}
				animate={
					isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
				}
				transition={{ duration: 0.8, delay: 0.2 }}
				whileHover={{ scale: 1.05 }}
			>
				<motion.div
					animate={{ rotate: [0, 360] }}
					transition={{
						duration: 4,
						repeat: Number.POSITIVE_INFINITY,
						ease: "linear",
					}}
				>
					<Heart className="w-6 h-6 text-barbie-accent" />
				</motion.div>
				<span className="text-barbie-text font-bold text-sm uppercase tracking-wider">
					Get In Touch
				</span>
				<div className="w-2 h-2 bg-barbie-accent rounded-full animate-pulse" />
			</motion.div>

			{/* Title */}
			<motion.h2
				className="text-5xl md:text-6xl lg:text-7xl font-luxury text-charcoal mb-6 leading-tight"
				initial={{ opacity: 0, y: 30 }}
				animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
				transition={{ duration: 1, delay: 0.4 }}
			>
				Let's Create Your
				<motion.span
					className="block text-barbie-text italic relative"
					initial={{ opacity: 0, x: -50 }}
					animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
					transition={{ duration: 1, delay: 0.8 }}
				>
					Beauty Story
					<motion.div
						className="absolute -right-8 -top-4 text-barbie-soft"
						animate={{ rotate: [0, 15, -15, 0] }}
						transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
					>
						<Sparkles className="w-8 h-8" />
					</motion.div>
				</motion.span>
			</motion.h2>

			<motion.p
				className="text-xl text-warm-gray max-w-3xl mx-auto leading-relaxed"
				initial={{ opacity: 0, y: 20 }}
				animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
				transition={{ duration: 1, delay: 1.2 }}
			>
				Ready to transform your look? We're here to make your beauty dreams come
				true. Book your appointment today!
			</motion.p>
		</motion.div>
	);
}
