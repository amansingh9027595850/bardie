import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import StatSection from "@/components/StatSection";
import { Link, createFileRoute } from "@tanstack/react-router";

import { MasonryGallery } from "@/components/MasonaryGallery";
import PreBridalCollage from "@/components/PreBridal";
import Testimonials from "@/components/Testimonnials";
import { CourseSection } from "@/components/course-section/course-section";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
	component: App,
});

function App() {
	return (
		<>
			<Hero />
			<StatSection />
			{/* About Preview Section */}
			<section className="relative py-28 bg-gradient-to-b from-white via-white to-barbie-bg/5">
				<div className="max-w-7xl mx-auto px-6 sm:px-8 grid md:grid-cols-12 gap-16 items-center">
					{/* Text Side */}
					<motion.div
						className="md:col-span-6"
						initial={{ opacity: 0, y: 30 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
					>
						<div className="mb-6">
							<span className="inline-block px-4 py-1 rounded-full bg-barbie-bg text-white text-sm tracking-wide font-medium">
								Our Story
							</span>
						</div>

						<h2 className="text-4xl lg:text-5xl font-serif font-bold text-charcoal mb-6 leading-tight">
							Not Just Beauty —<br />
							<span className="text-barbie-bg">A Movement of Confidence</span>
						</h2>

						<p className="text-lg text-warm-gray mb-6 leading-relaxed max-w-xl">
							Founded by Arohii in 2019, PRIARA school Of beauty and salon redefines what a salon can
							be. It's a sanctuary exclusively for women — a space of
							transformation, healing, and self-celebration. Here, beauty isn't
							vanity. It’s power.
						</p>

						<Link
							to="/about"
							className="inline-flex items-center px-6 py-3 rounded-full bg-barbie-text text-white font-semibold hover:bg-barbie-text/90 transition shadow-md"
						>
							Learn More
							<ArrowRight className="ml-2 h-5 w-5" />
						</Link>
					</motion.div>

					{/* Image Side */}
					<motion.div
						className="md:col-span-6 relative"
						initial={{ opacity: 0, scale: 0.95 }}
						whileInView={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.6, delay: 0.2 }}
						viewport={{ once: true }}
					>
						<div className="relative">
							<img
								src="/images/courses/banner-course.jpg?auto=compress&cs=tinysrgb&w=800"
								alt="Woman at PRIARA school Of beauty and salon"
								className="w-full h-[420px] object-cover rounded-3xl shadow-xl"
							/>

							{/* Floating Quote Bubble */}
							<div className="absolute -bottom-6 left-6 bg-white p-4 rounded-xl shadow-md max-w-xs border-l-4 border-barbie-bg">
								<p className="text-sm italic text-charcoal">
									“PRIARA school Of beauty and salon made me feel more like *me* — confident, bold,
									radiant.”
								</p>
								<span className="block mt-2 text-xs text-barbie-bg font-semibold">
									— More than beauty — it’s your glow, unleashed
								</span>
							</div>
						</div>
					</motion.div>
				</div>
			</section>

			<ServicesSection />
			<CourseSection
				variant="full"
				maxCourses={3}
				showFilters={false}
				showCTA={false}
			/>
			<PreBridalCollage />
			<MasonryGallery />
			<Testimonials />
		</>
	);
}
