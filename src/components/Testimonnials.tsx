import { motion } from "framer-motion";
// components/Testimonials.tsx
import { Quote } from "lucide-react";

export default function Testimonials() {
	const testimonials = [
		{
			name: "R K",
			quote:
				"Absolutely amazing experience! The haircut and eyelash extensions were perfect, and the staff made me feel comfortable and confident throughout.",
		},
		{
			name: "Isha Arora",
			quote:
				"Got hair smoothing done and the results were fantastic. My hair feels super soft and manageable. Aahil was professional and explained every step with care.",
		},
		{
			name: "Priyanka Kohli",
			quote:
				"Very nice experience! The team was polite and understanding, and my final look turned out exactly as I wanted. Will surely visit again!",
		},
		{
			name: "Christelda Vs",
			quote:
				"A perfect match for aesthetic salon lovers! The service and staff were amazing. Special thanks to Mrs. Anuja for the lovely nail art.",
		},
		{
			name: "Anisha Rawat",
			quote:
				"Had a wonderful experience with the package I booked. Especially loved the complimentary nail art — beautifully done!",
		},
		{
			name: "Vishakha Dhiman",
			quote:
				"Amazing experience! Can't believe I got a professional makeover on such a budget. Huge thanks to the entire team and my makeup artist!",
		},
	];

	return (
		<section className="py-28 bg-barbie-cream">
			<div className="max-w-6xl mx-auto px-6 sm:px-8">
				{/* Header */}
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
					className="text-center mb-20"
				>
					<h2 className="text-4xl font-serif font-bold text-barbie-accent mb-3">
						What Our <span className="text-barbie-bg">Clients Say</span>
					</h2>
					<p className="text-lg text-barbie-light max-w-xl mx-auto leading-relaxed">
						Hear directly from women who have experienced the artistry and care
						at PRIARA school Of beauty and salon — where beauty is redefined with every touch.
					</p>
				</motion.div>

				{/* Testimonials Grid */}
				<div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
					{testimonials.map(({ name, quote }, idx) => (
						<motion.div
							key={idx}
							className="bg-white rounded-xl p-8 shadow-barbie-soft hover:shadow-barbie-medium transition-all duration-300 border border-barbie-blush/50"
							initial={{ opacity: 0, y: 40 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.15 * idx, duration: 0.6 }}
							viewport={{ once: true, margin: "0px 0px -50px 0px" }}
						>
							<Quote className="w-8 h-8 text-barbie-bg mb-4 opacity-80" />
							<p className="text-barbie-graphite text-base leading-relaxed mb-6">
								"{quote}"
							</p>
							<p className="text-barbie-bg font-medium">{name}</p>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
