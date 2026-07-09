import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import {
	ArrowRight,
	Award,
	BookOpen,
	Calendar,
	Clock,
	PhoneCall,
	Sparkles,
} from "lucide-react";
import { useRef } from "react";

const MotionLink = motion(Link);

const fadeUp = (delay = 0.2) => ({
	initial: { opacity: 0, y: 20 },
	animate: { opacity: 1, y: 0 },
	transition: { delay, duration: 0.8 },
});

const Hero = () => {
	const sectionRef = useRef<HTMLElement>(null);
	const { scrollYProgress } = useScroll({
		target: sectionRef,
		offset: ["start start", "end start"],
	});
	const yBackground = useTransform(scrollYProgress, [0, 1], [0, 150]);
	const yContent = useTransform(scrollYProgress, [0, 1], [0, 100]);

	return (
		<section ref={sectionRef} className="relative h-screen w-full overflow-hidden">
			<motion.div className="absolute inset-0 z-0" style={{ y: yBackground }}>
				<img
					loading="lazy"
					src="/images/hero/banner-babrie.jpeg"
					alt="Luxury beauty products laid out in a flatlay - eyeshadow, lipstick, powder"
					className="w-full h-[110%] object-cover"
				/>
				<div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-barbie-bg/30" />
				<div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
			</motion.div>

			<motion.div
				className="relative z-10 h-full flex items-center pt-24 sm:pt-20"
				style={{ y: yContent }}
			>
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
					<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
						<div className="lg:col-span-8 text-white">
							<motion.div
								className="inline-flex items-center space-x-2 text-barbie-soft text-sm font-medium tracking-widest uppercase pt-16 md:pt-4 mb-6"
								{...fadeUp(0.2)}
							>
								<div className="w-8 h-px bg-barbie-soft" />
								<span>Premium Beauty Experience</span>
								<div className="w-8 h-px bg-barbie-soft" />
							</motion.div>

							<motion.h1
								className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif leading-tight mb-6"
								{...fadeUp(0.3)}
							>
								<span className="block">Where Beauty</span>
								<span className="block text-barbie-soft italic font-bold">
									Meets Art
								</span>
								<span className="block text-2xl md:text-3xl lg:text-4xl font-sans font-light mt-2 text-white/90">
									Your Glam Journey Starts Here
								</span>
							</motion.h1>

							<motion.div className="mb-8 space-y-3" {...fadeUp(0.4)}>
								<div className="flex flex-wrap gap-2 text-sm md:text-base text-white/90">
									<span className="bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20">
										Luxury Salon Services
									</span>
									<span className="bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20">
										Expert Makeup
									</span>
									<span className="bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20">
										Hair Services
									</span>
								</div>
								<div className="flex flex-wrap gap-2 text-sm md:text-base text-white/90">
									<span className="bg-barbie-bg/20 backdrop-blur-sm px-3 py-1 rounded-full border border-barbie-soft/30">
										Skin Services
									</span>
									<span className="bg-barbie-bg/20 backdrop-blur-sm px-3 py-1 rounded-full border border-barbie-soft/30">
										Nail Extensions
									</span>
									<span className="bg-barbie-bg/20 backdrop-blur-sm px-3 py-1 rounded-full border border-barbie-soft/30">
										Lash Extensions
									</span>
								</div>
								<div className="flex flex-wrap gap-2 text-sm md:text-base text-white/90">
									<span className="bg-barbie-bg px-3 py-1 rounded-full text-white font-medium">
										Permanent Makeup
									</span>
									<span className="bg-barbie-bg px-3 py-1 rounded-full text-white font-medium">
										Makeup Courses
									</span>
									<span className="bg-barbie-bg px-3 py-1 rounded-full text-white font-medium">
										Cosmetology Course
									</span>
								</div>
							</motion.div>

							<motion.div
								className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8"
								{...fadeUp(0.5)}
							>
								<MotionLink
									to="/services"
									aria-label="Book an Appointment"
									className="bg-barbie-bg hover:bg-barbie-pink text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 flex items-center justify-center space-x-3 group shadow-lg hover:shadow-xl"
									whileHover={{ scale: 1.05, y: -2 }}
									whileTap={{ scale: 0.95 }}
								>
									<Calendar className="h-5 w-5" />
									<span>Book an Appointment</span>
									<ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
								</MotionLink>

								<MotionLink
									to="/courses"
									aria-label="Enroll Now"
									className="hidden sm:flex bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border border-white/30 hover:border-white/50 px-8 py-4 rounded-full font-semibold transition-all duration-300 items-center justify-center space-x-3 group"
									whileHover={{ scale: 1.05, y: -2 }}
									whileTap={{ scale: 0.95 }}
								>
									<BookOpen className="h-5 w-5" />
									<span>Enroll Now</span>
									<ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
								</MotionLink>

								<a href="tel:+919634633483">
									<motion.button
										type="button"
										aria-label="Call Us"
										className="hidden sm:flex bg-transparent border-2 border-barbie-soft text-barbie-soft hover:bg-barbie-bg hover:text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 items-center justify-center space-x-3 group"
										whileHover={{ scale: 1.05, y: -2 }}
										whileTap={{ scale: 0.95 }}
									>
										<PhoneCall className="h-5 w-5" />
										<span>Call Us</span>
										<ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
									</motion.button>
								</a>
							</motion.div>
						</div>
					</div>

					<motion.div
						className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-8 text-white/60"
						{...fadeUp(0.8)}
					>
						<div className="flex items-center space-x-2">
							<Clock className="h-4 w-4" />
							<span className="text-sm">Open 7 Days a Week</span>
						</div>
						<div className="flex items-center space-x-2">
							<Award className="h-4 w-4" />
							<span className="text-sm">Certified Professionals</span>
						</div>
						<div className="flex items-center space-x-2">
							<Sparkles className="h-4 w-4" />
							<span className="text-sm">Premium Products Only</span>
						</div>
					</motion.div>
				</div>
			</motion.div>
		</section>
	);
};

export default Hero;
