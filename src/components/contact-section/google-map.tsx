"use client";

import { motion } from "framer-motion";
import { ExternalLink, MapPin } from "lucide-react";

interface GoogleMapProps {
	isInView: boolean;
}

export function GoogleMap({ isInView }: GoogleMapProps) {
	const mapUrl =
		"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3443.175!2d78.0322!3d30.3165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDE4JzU5LjQiTiA3OMKwMDEnNTUuOSJF!5e0!3m2!1sen!2sin!4v1234567890";

	return (
		<motion.div
			className="relative"
			initial={{ opacity: 0, scale: 0.9 }}
			animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
			transition={{ duration: 1, delay: 0.5 }}
		>
			{/* Map Header */}
			<motion.div
				className="flex items-center justify-between mb-6"
				initial={{ opacity: 0, y: 20 }}
				animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
				transition={{ duration: 0.8, delay: 0.7 }}
			>
				<div className="flex items-center space-x-3">
					<div className="w-12 h-12 bg-gradient-to-br from-barbie-bg to-barbie-accent rounded-full flex items-center justify-center">
						<MapPin className="w-6 h-6 text-white" />
					</div>
					<div>
						<h3 className="text-2xl font-bold text-charcoal">Find Us Here</h3>
						<p className="text-warm-gray">Located in the heart of Dehradun</p>
					</div>
				</div>
				<motion.a
					href="https://maps.google.com/?q=Vikram+Tower+upper+NATHANPUR+ring+road+Dehradun"
					target="_blank"
					rel="noopener noreferrer"
					className="flex items-center space-x-2 text-barbie-text hover:text-barbie-bg transition-colors duration-300"
					whileHover={{ scale: 1.05 }}
					whileTap={{ scale: 0.95 }}
				>
					<span className="font-bold">Open in Maps</span>
					<ExternalLink className="w-4 h-4" />
				</motion.a>
			</motion.div>

			{/* Map Container */}
			<motion.div
				className="relative overflow-hidden rounded-3xl shadow-2xl border-4 border-white"
				whileHover={{ scale: 1.02 }}
				transition={{ duration: 0.3 }}
			>
				<iframe
					src={mapUrl}
					width="100%"
					height="400"
					style={{ border: 0 }}
					allowFullScreen
					loading="lazy"
					referrerPolicy="no-referrer-when-downgrade"
					className="w-full h-96 lg:h-[400px]"
					title="PRIARA school Of beauty and salon Location"
				/>

				{/* Map Overlay */}
				<div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />

				{/* Location Badge */}
				<motion.div
					className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg"
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 1 }}
				>
					<div className="flex items-center space-x-2">
						<div className="w-3 h-3 bg-barbie-bg rounded-full animate-pulse" />
						<span className="text-charcoal font-bold text-sm">
							PRIARA school Of beauty and salon
						</span>
					</div>
				</motion.div>
			</motion.div>

			{/* Address Details */}
			<motion.div
				className="mt-6 bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-barbie-soft/20 shadow-lg"
				initial={{ opacity: 0, y: 20 }}
				animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
				transition={{ duration: 0.8, delay: 0.9 }}
			>
				<h4 className="font-bold text-charcoal mb-3 flex items-center space-x-2">
					<MapPin className="w-5 h-5 text-barbie-accent" />
					<span>Complete Address</span>
				</h4>
				<p className="text-warm-gray leading-relaxed">
					Vikram Tower, Upper Nathanpur
					<br />
					Ring Road
					<br />
					Dehradun, Uttarakhand - 248001
				</p>
				<div className="mt-4 flex items-center space-x-4 text-sm text-barbie-text">
					<span className="flex items-center space-x-1">
						<div className="w-2 h-2 bg-green-500 rounded-full" />
						<span>Easy Parking Available</span>
					</span>
					<span className="flex items-center space-x-1">
						<div className="w-2 h-2 bg-blue-500 rounded-full" />
						<span>Ground Floor Access</span>
					</span>
				</div>
			</motion.div>
		</motion.div>
	);
}
