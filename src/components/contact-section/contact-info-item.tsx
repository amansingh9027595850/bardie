"use client";

import { motion } from "framer-motion";
import { slideInVariants } from "./animations";
import type { ContactInfo } from "./types";

interface ContactInfoItemProps {
	info: ContactInfo;
	index: number;
}

export function ContactInfoItem({ info, index }: ContactInfoItemProps) {
	const isReversed = index % 2 === 1;

	return (
		<motion.div
			variants={slideInVariants}
			className={`flex items-center gap-8 ${isReversed ? "flex-row-reverse" : ""}`}
		>
			{/* Icon Section */}
			<motion.div
				className="relative flex-shrink-0"
				whileHover={{ scale: 1.1, rotate: 5 }}
				transition={{ duration: 0.3 }}
			>
				<div
					className={`w-24 h-24 bg-gradient-to-br ${info.gradient} rounded-3xl flex items-center justify-center shadow-lg`}
				>
					<info.icon className="w-10 h-10 text-white" />
				</div>
				{/* Decorative ring */}
				<div className="absolute -inset-2 border-2 border-barbie-soft/30 rounded-3xl animate-pulse" />
			</motion.div>

			{/* Content Section */}
			<motion.div
				className={`flex-1 ${isReversed ? "text-right" : "text-left"}`}
				initial={{ opacity: 0, x: isReversed ? 30 : -30 }}
				animate={{ opacity: 1, x: 0 }}
				transition={{ duration: 0.8, delay: 0.2 }}
			>
				<h3 className="text-2xl font-bold text-charcoal mb-3">{info.label}</h3>
				{Array.isArray(info.value) ? (
					<div className="space-y-2">
						{info.value.map((item, idx) => (
							<p key={idx} className="text-lg text-warm-gray leading-relaxed">
								{item}
							</p>
						))}
					</div>
				) : (
					<p className="text-lg text-warm-gray leading-relaxed max-w-md">
						{info.value}
					</p>
				)}
				{info.href && (
					<motion.a
						href={info.href}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center mt-4 text-barbie-text font-bold hover:text-barbie-bg transition-colors duration-300"
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.95 }}
					>
						<span>Connect Now</span>
						<motion.div
							animate={{ x: [0, 4, 0] }}
							transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
							className="ml-2"
						>
							→
						</motion.div>
					</motion.a>
				)}
			</motion.div>
		</motion.div>
	);
}
