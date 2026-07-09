import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowRight, Phone, Play, X } from "lucide-react";
import { useRef, useState } from "react";
import { containerVariants } from "./animations";
import { CourseCard } from "./course-card";
import { CourseFilters } from "./course-filters";
import { CourseHeader } from "./course-header";
import { courses, filters } from "./data";
import type { CourseSectionProps } from "./types";


import { COURSE_SECTION_CONFIG as COURSE_CONFIG } from "@/lib/data";

export function CourseSection({
	variant = "homepage",
	showFilters = true,
	maxCourses,
	showCTA = true,
	showHeader = true,
}: CourseSectionProps & { showHeader?: boolean }) {
	const [activeFilter, setActiveFilter] = useState("all");
	const [isModalOpen, setIsModalOpen] = useState(false);
	const sectionRef = useRef(null);
	const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

	const isHomepage = variant === "homepage";
	const displayLimit = maxCourses || (isHomepage ? 3 : courses.length);

	const filteredCourses =
		activeFilter === "all"
			? courses
			: courses.filter((course) => course.category === activeFilter);

	const displayedCourses = filteredCourses.slice(0, displayLimit);

	const handleWhatsAppRedirect = () => {
		const url = `https://wa.me/${COURSE_CONFIG.whatsapp.number}?text=${encodeURIComponent(COURSE_CONFIG.whatsapp.consultationMessage)}`;
		window.open(url, "_blank");
	};

	const handleOpenModal = () => setIsModalOpen(true);
	const handleCloseModal = () => setIsModalOpen(false);

	return (
		<section
			ref={sectionRef}
			className={`relative py-24 ${
				isHomepage
					? "bg-barbie-blush"
					: "bg-gradient-to-br from-pearl-white via-barbie-cream to-pearl-white"
			}`}
		>
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
				{showHeader && <CourseHeader variant={variant} isInView={isInView} />}

				{showFilters && (
					<CourseFilters
						filters={filters}
						activeFilter={activeFilter}
						onFilterChange={setActiveFilter}
						isInView={isInView}
						variant={variant}
					/>
				)}

				<AnimatePresence mode="wait">
					<motion.div
						key={activeFilter}
						className="space-y-12"
						variants={containerVariants}
						initial="hidden"
						animate="visible"
						exit="hidden"
					>
						{displayedCourses.map((course, index) => (
							<CourseCard
								key={`${course.title}-${activeFilter}`}
								course={course}
								index={index}
								variant={variant}
								whatsappNumber={COURSE_CONFIG.whatsapp.number}
								inquiryMessage={`Good day. I came across the "${course.title}" course and would like to know more about it. Could you please share information regarding the curriculum, schedule, pricing, and how to enroll? Thank you in advance.`}
								ctaLabel="Inquire Now"
							/>
						))}
					</motion.div>
				</AnimatePresence>

				{filteredCourses.length > displayLimit && (
					<motion.div
						className="text-center mt-16"
						initial={{ opacity: 0, y: 30 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.5 }}
					>
						<motion.a
							href="/courses"
							className="inline-flex items-center space-x-3 bg-barbie-bg text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-barbie-text transition-all duration-300 shadow-lg"
							whileHover={{ scale: 1.05, y: -2 }}
							whileTap={{ scale: 0.95 }}
						>
							<span>Explore All Courses</span>
							<ArrowRight className="w-5 h-5" />
						</motion.a>
					</motion.div>
				)}

				{showCTA && (
					<motion.div
						className="text-center mt-20"
						initial={{ opacity: 0, y: 40 }}
						animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
						transition={{ duration: 1, delay: 0.8 }}
					>
						<div
							className={`rounded-3xl p-12 border shadow-xl ${
								isHomepage
									? "bg-white/80 backdrop-blur-sm border-barbie-soft/20 text-charcoal"
									: "bg-charcoal text-white border-charcoal"
							}`}
						>
							<h3
								className={`text-3xl md:text-4xl font-bold mb-4 ${isHomepage ? "text-charcoal" : "text-white"}`}
							>
								{COURSE_CONFIG.cta.title}
							</h3>
							<p
								className={`text-xl mb-8 max-w-2xl mx-auto ${isHomepage ? "text-warm-gray" : "text-white/80"}`}
							>
								{COURSE_CONFIG.cta.subtitle}
							</p>

							<div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
								<motion.button
									className="bg-barbie-bg text-white px-8 py-4 rounded-full font-bold hover:bg-barbie-text transition-all duration-300 flex items-center space-x-2 shadow-lg"
									whileHover={{ scale: 1.05, y: -2 }}
									whileTap={{ scale: 0.98 }}
									onClick={handleWhatsAppRedirect}
								>
									<Phone className="h-5 w-5" />
									<span>{COURSE_CONFIG.cta.buttons.consultation}</span>
								</motion.button>
								<motion.button
									onClick={handleOpenModal}
									className={`border-2 px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all duration-300 flex items-center space-x-2 ${
										isHomepage
											? "border-barbie-text text-barbie-text"
											: "border-white/30 text-white"
									}`}
									whileHover={{ scale: 1.05, y: -2 }}
									whileTap={{ scale: 0.98 }}
								>
									<Play className="h-5 w-5" />
									<span>{COURSE_CONFIG.cta.buttons.video}</span>
								</motion.button>
							</div>
						</div>
					</motion.div>
				)}
			</div>

			{/* Video Modal */}
			<AnimatePresence>
				{isModalOpen && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						onClick={handleCloseModal}
						className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 cursor-pointer"
					>
						<motion.div
							initial={{ scale: 0.9, y: 50 }}
							animate={{ scale: 1, y: 0 }}
							exit={{ scale: 0.9, y: 50 }}
							onClick={(e) => e.stopPropagation()}
							className="relative w-full max-w-4xl aspect-video bg-black rounded-lg shadow-xl"
						>
							<video
								className="w-full h-full rounded-lg"
								src={COURSE_CONFIG.video.path}
								controls
								autoPlay
							>
								Your browser does not support the video tag.
							</video>

							<motion.button
								onClick={handleCloseModal}
								whileHover={{ scale: 1.1 }}
								whileTap={{ scale: 0.9 }}
								className="absolute -top-4 -right-4 p-2 rounded-full bg-white text-black shadow-lg"
							>
								<X className="h-5 w-5" />
							</motion.button>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</section>
	);
}
