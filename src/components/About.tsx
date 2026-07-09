import { motion, useInView } from "framer-motion";
import {
	ArrowRight,
	CheckCircle,
	Gem,
	Eye,
	HeartHandshake,
	Wand2,
	Sprout,
	Target,
} from "lucide-react";
import { useRef } from "react";

import { ABOUT_CONFIG } from "@/lib/data";

const getIconComponent = (iconName: string) => {
	const iconMap = { Wand2, HeartHandshake, Gem, Sprout } as const;
	return iconMap[iconName as keyof typeof iconMap] || Wand2;
};

const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.1,
			delayChildren: 0.1,
		},
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 30 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
	},
};

const slideInLeft = {
	hidden: { opacity: 0, x: -60 },
	visible: {
		opacity: 1,
		x: 0,
		transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const },
	},
};

const slideInRight = {
	hidden: { opacity: 0, x: 60 },
	visible: {
		opacity: 1,
		x: 0,
		transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const },
	},
};

export default function AboutUs() {
	const storyRef = useRef<HTMLDivElement>(null);
	const valuesRef = useRef<HTMLDivElement>(null);
	const missionRef = useRef<HTMLDivElement>(null);
	const founderRef = useRef<HTMLDivElement>(null);

	const storyInView = useInView(storyRef, { once: true, amount: 0.3 });
	const valuesInView = useInView(valuesRef, { once: true, amount: 0.2 });
	const missionInView = useInView(missionRef, { once: true, amount: 0.3 });
	const founderInView = useInView(founderRef, { once: true, amount: 0.3 });

	const handleBookAppointment = () => {
		const whatsappUrl = `https://wa.me/${ABOUT_CONFIG.whatsapp.number}?text=${encodeURIComponent(ABOUT_CONFIG.whatsapp.message)}`;
		window.open(whatsappUrl, "_blank");
	};

	return (
		<section className="relative w-full bg-barbie-cream overflow-hidden">
			{/* Our Story */}
			<div ref={storyRef} className="relative py-20 bg-white">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="grid lg:grid-cols-2 gap-16 items-center">
						<motion.div
							variants={slideInLeft}
							initial="hidden"
							animate={storyInView ? "visible" : "hidden"}
						>
							<div className="max-w-xl">
								<div className="inline-flex items-center px-3 py-1 rounded-full bg-barbie-bg/10 text-barbie-bg text-sm font-medium mb-6">
									<HeartHandshake className="h-4 w-4 mr-2" />
									{ABOUT_CONFIG.story.badge}
								</div>

								<h2 className="text-4xl lg:text-5xl font-serif font-bold text-barbie-charcoal mb-6 leading-tight">
									{ABOUT_CONFIG.story.title}
									<span className="block text-barbie-bg">
										{ABOUT_CONFIG.story.titleHighlight}
									</span>
								</h2>

								<div className="space-y-6 text-lg text-barbie-graphite leading-relaxed">
									{ABOUT_CONFIG.story.paragraphs.map((paragraph, index) => (
										<p key={index}>{paragraph}</p>
									))}
								</div>

								<div className="mt-8 p-6 bg-barbie-pearl rounded-2xl border border-barbie-blush/20">
									<p className="text-barbie-charcoal font-medium text-lg">
										✨ {ABOUT_CONFIG.story.promise}
									</p>
								</div>
							</div>
						</motion.div>

						<motion.div
							variants={slideInRight}
							initial="hidden"
							animate={storyInView ? "visible" : "hidden"}
							className="relative hidden md:block"
						>
							<div className="relative rounded-3xl overflow-hidden shadow-barbie-medium">
								<img
									src={ABOUT_CONFIG.story.image}
									alt="Women enjoying beauty treatments at salon"
									className="w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] object-cover"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

								<div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-barbie-soft">
									<div className="flex items-center space-x-2">
										<Gem className="h-4 w-4 text-barbie-bg" />
										<span className="text-sm font-semibold text-barbie-charcoal">
											Women-Only Salon
										</span>
									</div>
								</div>
							</div>
						</motion.div>
					</div>
				</div>
			</div>

			{/* Founder's Vision */}
			<div ref={founderRef} className="relative py-20 bg-barbie-pearl">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="grid lg:grid-cols-2 gap-16 items-center">
						<motion.div
							variants={slideInLeft}
							initial="hidden"
							animate={founderInView ? "visible" : "hidden"}
						>
							<div className="relative rounded-3xl overflow-hidden shadow-barbie-medium">
								<img
									src={ABOUT_CONFIG.founder.image}
									alt="Founder Arohii's vision"
									className="w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] object-cover"
								/>
								<div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-barbie-soft">
									<div className="text-center">
										<div className="text-lg font-bold text-barbie-bg">
											{ABOUT_CONFIG.founder.name}
										</div>
										<div className="text-sm text-barbie-graphite">
											{ABOUT_CONFIG.founder.role}
										</div>
									</div>
								</div>
							</div>
						</motion.div>

						<motion.div
							variants={slideInRight}
							initial="hidden"
							animate={founderInView ? "visible" : "hidden"}
							className="space-y-6"
						>
							<div className="inline-flex items-center px-4 py-2 rounded-full bg-barbie-bg text-white text-sm font-medium">
								<Eye className="h-4 w-4 mr-2" />
								{ABOUT_CONFIG.founder.badge}
							</div>

							<h2 className="text-4xl lg:text-5xl font-serif font-bold text-barbie-charcoal leading-tight">
								{ABOUT_CONFIG.founder.title}
								<span className="block text-barbie-bg">
									{ABOUT_CONFIG.founder.titleHighlight}
								</span>
							</h2>

							<p className="text-xl text-barbie-graphite leading-relaxed">
								{ABOUT_CONFIG.founder.subtitle}
							</p>

							<div className="space-y-4">
								{ABOUT_CONFIG.founder.services.map((service, index) => (
									<div key={index} className="flex items-center space-x-3">
										<CheckCircle className="h-5 w-5 text-barbie-bg flex-shrink-0" />
										<span className="text-barbie-graphite">{service}</span>
									</div>
								))}
							</div>

							<button
								type="button"
								className="inline-flex items-center px-6 py-3 bg-barbie-bg text-white rounded-full font-semibold hover:bg-barbie-text transition-all duration-300 shadow-barbie-medium"
								onClick={handleBookAppointment}
							>
								Book Your Experience
								<ArrowRight className="h-5 w-5 ml-2" />
							</button>
						</motion.div>
					</div>
				</div>
			</div>

			{/* Mission & Vision */}
			<div ref={missionRef} className="relative py-20 bg-white">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="grid lg:grid-cols-2 gap-16 items-center">
						<motion.div
							variants={slideInLeft}
							initial="hidden"
							animate={missionInView ? "visible" : "hidden"}
							className="space-y-6"
							id="our-mission"
							style={{ scrollMarginTop: "80px" }}
						>
							<div className="inline-flex items-center px-4 py-2 rounded-full bg-barbie-bg text-white text-sm font-medium">
								<Target className="h-4 w-4 mr-2" />
								{ABOUT_CONFIG.mission.badge}
							</div>

							<h2 className="text-4xl lg:text-5xl font-serif font-bold text-barbie-charcoal leading-tight">
								{ABOUT_CONFIG.mission.title}
								<span className="block text-barbie-bg">
									{ABOUT_CONFIG.mission.titleHighlight}
								</span>
							</h2>

							<p className="text-xl text-barbie-graphite leading-relaxed">
								{ABOUT_CONFIG.mission.description}
							</p>
						</motion.div>

						<motion.div
							variants={slideInRight}
							initial="hidden"
							animate={missionInView ? "visible" : "hidden"}
							className="relative"
						>
							<div className="relative rounded-3xl overflow-hidden shadow-barbie-medium">
								<img
									src={ABOUT_CONFIG.mission.image}
									alt="Women experiencing self-care and empowerment"
									className="w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] object-cover"
								/>
								<div className="absolute inset-0 bg-gradient-to-bl from-barbie-bg/20 to-transparent" />
							</div>
						</motion.div>
					</div>
				</div>
			</div>

			{/* Core Values */}
			<div
				ref={valuesRef}
				className="relative py-20 bg-gradient-to-b from-white to-barbie-cream/30"
			>
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={
							valuesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
						}
						transition={{ duration: 0.6 }}
						className="text-center mb-16"
					>
						<div className="inline-flex items-center px-6 py-2 rounded-full bg-barbie-bg/10 text-barbie-bg text-sm font-medium mb-6 shadow-barbie-soft">
							<Wand2 className="h-5 w-5 mr-2" />
							{ABOUT_CONFIG.values.badge}
						</div>

						<h2 className="text-4xl lg:text-5xl font-serif font-bold text-barbie-charcoal mb-6 leading-tight">
							{ABOUT_CONFIG.values.title}
							<span className="block text-barbie-bg">
								{ABOUT_CONFIG.values.titleHighlight}
							</span>
						</h2>

						<p className="text-xl text-barbie-graphite max-w-3xl mx-auto leading-relaxed">
							{ABOUT_CONFIG.values.subtitle}
						</p>
					</motion.div>

					<motion.div
						className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
						variants={containerVariants}
						initial="hidden"
						animate={valuesInView ? "visible" : "hidden"}
					>
						{ABOUT_CONFIG.values.items.map((value) => {
							const IconComponent = getIconComponent(value.icon);
							return (
								<motion.div
									key={value.title}
									variants={itemVariants}
									className={`group relative ${value.color} rounded-2xl p-8 shadow-barbie-soft hover:shadow-barbie-medium transition-shadow duration-300 overflow-hidden border`}
								>
									<div className="relative z-10 text-center h-full flex flex-col">
										<div className="w-16 h-16 mb-6 mx-auto rounded-xl bg-gradient-to-br from-barbie-bg to-barbie-text flex items-center justify-center">
											<IconComponent className="h-8 w-8 text-white" />
										</div>

										<h3 className="text-xl font-serif font-semibold text-barbie-charcoal mb-4">
											{value.title}
										</h3>
										<p className="text-barbie-graphite leading-relaxed flex-grow">
											{value.description}
										</p>
									</div>
								</motion.div>
							);
						})}
					</motion.div>
				</div>
			</div>
		</section>
	);
}
