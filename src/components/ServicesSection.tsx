"use client";

import { Spotlight } from "@/components/ui/spotlight";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Calendar, Sparkles, X } from "lucide-react";
import { useRef, useState } from "react";

interface ServiceItem {
	icon: React.ElementType;
	title: string;
	subtitle: string;
	description: string;
	image: string;
	features: string[];
}

import { SERVICES_CONFIG, SERVICES_LIST as services } from "@/lib/data";

const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.1,
			delayChildren: 0.2,
		},
	},
};

const cardVariants = {
	hidden: {
		opacity: 0,
		y: 30,
		scale: 0.95,
	},
	visible: {
		opacity: 1,
		y: 0,
		scale: 1,
		transition: {
			duration: 0.6,
			ease: [0.25, 0.46, 0.45, 0.94] as const,
		},
	},
};

const modalVariants = {
	hidden: {
		opacity: 0,
		scale: 0.8,
		y: 50,
	},
	visible: {
		opacity: 1,
		scale: 1,
		y: 0,
		transition: {
			duration: 0.3,
			ease: "easeOut" as const,
		},
	},
	exit: {
		opacity: 0,
		scale: 0.8,
		y: 50,
		transition: {
			duration: 0.2,
		},
	},
};

export default function ServicesSection({ showHeader = true }) {
	const [hoveredCard, setHoveredCard] = useState<number | null>(null);
	const [selectedService, setSelectedService] = useState<ServiceItem | null>(
		null,
	);
	const [showModal, setShowModal] = useState(false);
	const sectionRef = useRef<HTMLDivElement>(null);
	const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

	const handleBookAppointment = (serviceTitle: string) => {
		const message = SERVICES_CONFIG.whatsapp.messageTemplate(serviceTitle);
		const whatsappUrl = `https://wa.me/${SERVICES_CONFIG.whatsapp.number}?text=${encodeURIComponent(message)}`;
		window.open(whatsappUrl, "_blank");
		setShowModal(false);
	};

	const handleMobileCardClick = (service: ServiceItem) => {
		setSelectedService(service);
		setShowModal(true);
	};

	const closeModal = () => {
		setShowModal(false);
		setSelectedService(null);
	};

	return (
		<section className="relative py-24 bg-cream overflow-hidden">
			<Spotlight
				gradientFirst="radial-gradient(68.54% 68.72% at 55.02% 31.46%, hsla(336, 100%, 50%, 0.06) 0, hsla(341, 100%, 55%, 0.03) 50%, hsla(336, 100%, 45%, 0) 80%)"
				gradientSecond="radial-gradient(50% 50% at 50% 50%, hsla(333, 100%, 85%, 0.05) 0, hsla(335, 100%, 55%, 0.02) 80%, transparent 100%)"
				gradientThird="radial-gradient(50% 50% at 50% 50%, hsla(332, 100%, 85%, 0.04) 0, hsla(327, 100%, 85%, 0.03) 80%, transparent 100%)"
			/>

			<div
				ref={sectionRef}
				className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
			>
				{showHeader && (
					<motion.div
						initial={{ opacity: 0, y: 30 }}
						animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
						transition={{ duration: 0.8, ease: "easeOut" }}
						className="text-center mb-20"
					>
						<h2 className="display-lg font-luxury text-charcoal mb-8 leading-tight">
							{SERVICES_CONFIG.header.title}
							<span className="block text-barbie-text font-bold italic">
								{SERVICES_CONFIG.header.titleHighlight}
							</span>
						</h2>

						<p className="text-responsive-xl text-warm-gray max-w-3xl mx-auto leading-relaxed">
							{SERVICES_CONFIG.header.subtitle}
						</p>
					</motion.div>
				)}

				<motion.div
					className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
					variants={containerVariants}
					initial="hidden"
					animate={isInView ? "visible" : "hidden"}
				>
					{services.map((service, index) => (
						<motion.div
							key={index}
							variants={cardVariants}
							className="group relative h-96"
							onMouseEnter={() =>
								window.innerWidth >= 1024 && setHoveredCard(index)
							}
							onMouseLeave={() =>
								window.innerWidth >= 1024 && setHoveredCard(null)
							}
						>
							<div className="hidden lg:block perspective-1000 w-full h-full">
								<motion.div
									className="relative w-full h-full transition-all duration-700 transform-style-preserve-3d"
									style={{
										transform:
											hoveredCard === index
												? "rotateY(180deg)"
												: "rotateY(0deg)",
									}}
								>
									<div className="absolute inset-0 w-full h-full rounded-3xl overflow-hidden backface-hidden shadow-barbie-subtle border border-barbie-soft/10">
										<img
											src={service.image}
											alt={service.title}
											className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
										/>
										<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
										<div className="absolute bottom-6 left-6 text-white pr-6">
											<div className="text-barbie-pink bg-white/95 backdrop-blur-sm rounded-full w-14 h-14 flex items-center justify-center mb-4 shadow-lg">
												<service.icon className="w-7 h-7" />
											</div>
											<h3 className="text-2xl font-serif font-bold mb-2">
												{service.title}
											</h3>
											<p className="text-sm text-white/80 line-clamp-2 leading-relaxed">
												{service.subtitle}
											</p>
										</div>
									</div>

									<div className="absolute inset-0 w-full h-full bg-white rounded-3xl p-8 backface-hidden rotate-y-180 flex flex-col justify-between shadow-barbie-medium border border-barbie-soft/30">
										<div>
											<div className="flex items-center space-x-3 mb-4">
												<span className="text-barbie-pink bg-barbie-pink/10 p-2 rounded-xl">
													<service.icon className="w-6 h-6" />
												</span>
												<h3 className="text-xl font-serif font-bold text-barbie-charcoal">
													{service.title}
												</h3>
											</div>
											<p className="text-sm text-barbie-graphite leading-relaxed mb-6">
												{service.description}
											</p>
										</div>

										<div className="flex items-center justify-between">
											<button
												type="button"
												onClick={() => handleBookAppointment(service.title)}
												className="bg-barbie-bg text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-barbie-text transition-all duration-300 flex items-center space-x-2 shadow-barbie-soft group/btn"
											>
												<Calendar className="w-4 h-4" />
												<span>Book Now</span>
												<ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
											</button>
										</div>
									</div>
								</motion.div>
							</div>

							<div
								className="lg:hidden relative w-full h-full rounded-3xl overflow-hidden shadow-barbie-subtle border border-barbie-soft/10 cursor-pointer"
								onClick={() => handleMobileCardClick(service)}
								onKeyDown={(e) => {
									if (e.key === "Enter" || e.key === " ") {
										handleMobileCardClick(service);
									}
								}}
								role="button"
								tabIndex={0}
							>
								<img
									src={service.image}
									alt={service.title}
									className="w-full h-full object-cover"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
								<div className="absolute bottom-6 left-6 text-white pr-6">
									<div className="text-barbie-pink bg-white/95 backdrop-blur-sm rounded-full w-12 h-12 flex items-center justify-center mb-3 shadow-lg">
										<service.icon className="w-6 h-6" />
									</div>
									<h3 className="text-xl font-serif font-bold mb-1">
										{service.title}
									</h3>
									<p className="text-xs text-white/80 line-clamp-2 leading-relaxed">
										{service.subtitle}
									</p>
								</div>
							</div>
						</motion.div>
					))}
				</motion.div>

				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
					transition={{ duration: 0.8, delay: 0.8 }}
					className="text-center mt-20"
				>
					<div className="inline-flex items-center space-x-4 bg-white/90 backdrop-blur-sm px-8 py-4 rounded-full border border-barbie-soft/20 shadow-medium">
						<span className="text-charcoal font-medium">
							{SERVICES_CONFIG.cta.text}
						</span>
						<motion.button
							type="button"
							className="bg-barbie-bg text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-barbie-text transition-all duration-300"
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
							onClick={() => handleBookAppointment("General Inquiry")}
						>
							{SERVICES_CONFIG.cta.button}
						</motion.button>
					</div>
				</motion.div>
			</div>

			{showModal && selectedService && (
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
					onClick={(e) => e.target === e.currentTarget && closeModal()}
				>
					<motion.div
						variants={modalVariants}
						initial="hidden"
						animate="visible"
						exit="exit"
						className="relative bg-white rounded-3xl w-full max-w-md max-h-[85vh] overflow-hidden shadow-2xl"
					>
						<div className="relative">
							<img
								src={selectedService.image || "/placeholder.svg"}
								alt={selectedService.title}
								className="w-full h-48 object-cover"
							/>
							<div className="absolute inset-0 bg-black/20" />

							<div className="absolute top-4 right-4 flex items-center space-x-2">
								<motion.button
									type="button"
									onClick={() => handleBookAppointment(selectedService.title)}
									className="flex items-center space-x-1 bg-barbie-pink/90 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-md transition-all hover:bg-barbie-text hover:scale-105"
									whileHover={{ scale: 1.05 }}
									whileTap={{ scale: 0.95 }}
								>
									<Calendar className="w-3 h-3" />
									<span>Book Now</span>
								</motion.button>

								<button
									type="button"
									onClick={closeModal}
									className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-charcoal hover:bg-white transition-colors hover:scale-105"
								>
									<X className="w-4 h-4" />
								</button>
							</div>

							<div className="absolute top-4 left-4">
								<div className="text-barbie-pink bg-white/90 backdrop-blur-sm rounded-full w-12 h-12 flex items-center justify-center shadow-lg">
									<selectedService.icon className="w-6 h-6" />
								</div>
							</div>

							<div className="absolute bottom-4 left-4 right-4 text-white">
								<h3 className="text-xl font-bold font-serif">
									{selectedService.title}
								</h3>
								<p className="text-sm opacity-90">{selectedService.subtitle}</p>
							</div>
						</div>

						<div className="p-6 max-h-80 overflow-y-auto">
							<p className="text-warm-gray leading-relaxed mb-4 text-sm">
								{selectedService.description}
							</p>

							<div className="mb-6">
								<h4 className="text-base font-semibold text-charcoal mb-3">
									Our Specialties:
								</h4>
								<div className="grid grid-cols-2 gap-2">
									{selectedService.features.map((feature, idx) => (
										<div
											key={idx}
											className="flex items-center space-x-2 text-xs text-warm-gray bg-barbie-soft/10 px-2 py-1.5 rounded-lg"
										>
											<Sparkles className="w-3 h-3 text-barbie-text flex-shrink-0" />
											<span>{feature}</span>
										</div>
									))}
								</div>
							</div>

							<motion.button
								type="button"
								className="w-full bg-barbie-pink text-white px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 flex items-center justify-center space-x-2 hover:bg-barbie-text shadow-lg"
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								onClick={() => handleBookAppointment(selectedService.title)}
							>
								<Calendar className="h-4 w-4" />
								<span>Book Appointment</span>
							</motion.button>
						</div>
					</motion.div>
				</motion.div>
			)}
		</section>
	);
}
