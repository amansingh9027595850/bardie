"use client";

import { motion, useInView } from "framer-motion";
import {
	ArrowRight,
	Award,
	Calendar,
	Check,
	Clock,
	Heart,
	Loader2,
	Mail,
	MapPin,
	MessageCircle,
	Phone,
	Send,
	Sparkles,
	Star,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function ContactSection() {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		phone: "",
		service: "",
		message: "",
		preferredTime: "",
	});
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [isSubmitted, setIsSubmitted] = useState(false);

	const formRef = useRef(null);
	const mapRef = useRef(null);
	const isFormInView = useInView(formRef, { once: true, amount: 0.3 });
	const isMapInView = useInView(mapRef, { once: true, amount: 0.3 });

	// Clean up animations on unmount
	useEffect(() => {
		return () => {
			setIsSubmitting(false);
			setIsSubmitted(false);
		};
	}, []);

	const handleInputChange = (field: string, value: string) => {
		setFormData((prev) => ({ ...prev, [field]: value }));
	};
	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsSubmitting(true);
		setIsSubmitted(false);

		try {
			const response = await fetch("/api/contact.php", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(formData),
			});

			if (!response.ok) {
				throw new Error("Network response was not ok");
			}

			const result = await response.json();

			if (result.status === "success") {
				setFormData({
					name: "",
					email: "",
					phone: "",
					service: "",
					message: "",
					preferredTime: "",
				});
				setIsSubmitted(true);
				setTimeout(() => setIsSubmitted(false), 5000);
			} else {
				console.error("Server error:", result.message);
				alert(`Submission failed: ${result.message}`);
			}
		} catch (error) {
			console.error("Fetch error:", error);
			alert("A network error occurred. Please try again.");
		} finally {
			setIsSubmitting(false);
		}
	};

	const contactMethods = [
		{
			icon: Phone,
			title: "Call Us Now",
			primary: "+91 9634633483",
			secondary: "",
			description: "Instant booking & consultation",
			href: "tel:+919634633483",
			color: "text-barbie-pink",
			bgColor: "bg-pink-50",
		},
		{
			icon: Mail,
			title: "Email Us",
			primary: "barbieedollsalon@gmail.com",
			secondary: "Quick response guaranteed",
			description: "Professional consultation via email",
			href: "mailto:barbieedollsalon@gmail.com",
			color: "text-barbie-text",
			bgColor: "bg-rose-50",
		},
		{
			icon: MapPin,
			title: "Visit Our Salon",
			primary: "Vikram Tower, Upper Nathanpur",
			secondary: "Ring Road",
			description: "Dehradun, Uttarakhand - 248001",
			href: "https://maps.google.com/?q=Vikram+Tower+upper+NATHANPUR+ring+road+Dehradun",
			color: "text-barbie-accent",
			bgColor: "bg-amber-50",
		},
		{
			icon: Clock,
			title: "Opening Hours",
			primary: "Mon-Sun: 10:00 AM - 08:00 PM",
			secondary: "",
			description: "Extended hours for your convenience",
			color: "text-barbie-royal",
			bgColor: "bg-purple-50",
		},
	];

	const services = [
		"Hair Styling & Treatments",
		"Bridal Makeup & Styling",
		"Skin Care & Facials",
		"Nail Extensions & Art",
		"Lash Extensions",
		"Permanent Makeup",
		"Beauty Training Courses",
		"Party Makeup",
	];

	return (
		<section className="relative min-h-screen bg-white overflow-hidden">
			{/* Background Elements */}
			<div className="absolute inset-0 overflow-hidden">
				<div className="absolute top-20 left-10 w-64 h-64 bg-pink-100/20 rounded-full blur-3xl" />
				<div className="absolute top-1/3 right-20 w-48 h-48 bg-rose-100/20 rounded-full blur-2xl" />
				<div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-amber-100/10 rounded-full blur-3xl" />
			</div>

			<div className="relative z-10 container mx-auto px-4 py-20 max-w-7xl">
				{/* Contact Methods Grid */}
				<motion.div
					className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
					initial={{ opacity: 0, y: 50 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.6 }}
				>
					{contactMethods.map((method, index) => (
						<motion.div
							key={index}
							className={`relative p-6 rounded-2xl ${method.bgColor} border border-white/50 hover:shadow-xl transition-all duration-300 cursor-pointer group`}
							initial={{ opacity: 0, y: 40 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
							whileHover={{ y: -5, scale: 1.02 }}
							onClick={() => method.href && window.open(method.href, "_blank")}
						>
							<motion.div
								className={`w-12 h-12 mx-auto mb-4 ${method.color} flex items-center justify-center rounded-xl bg-white shadow-md`}
								whileHover={{ scale: 1.1, rotate: 5 }}
							>
								<method.icon className="w-6 h-6" />
							</motion.div>

							<h3 className="text-lg font-bold text-gray-800 mb-2 text-center">
								{method.title}
							</h3>
							<div className="text-center space-y-1">
								<p className="text-gray-800 font-semibold text-sm">
									{method.primary}
								</p>
								<p className="text-gray-600 text-xs">{method.secondary}</p>
								<p className="text-gray-500 text-xs">{method.description}</p>
							</div>

							{method.href && (
								<div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
									<div className="w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md">
										<ArrowRight className="w-3 h-3 text-gray-600" />
									</div>
								</div>
							)}
						</motion.div>
					))}
				</motion.div>

				{/* Main Content Section */}
				<div className="grid lg:grid-cols-3 gap-12 items-start">
					{/* Contact Form */}
					<motion.div
						ref={formRef}
						className="lg:col-span-2"
						initial={{ opacity: 0, x: -60 }}
						animate={
							isFormInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -60 }
						}
						transition={{ duration: 1 }}
					>
						<div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/50">
							{/* Form Header */}
							<motion.div
								className="mb-8"
								initial={{ opacity: 0, y: 30 }}
								animate={
									isFormInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
								}
								transition={{ duration: 0.8, delay: 0.2 }}
							>
								<div className="flex items-center space-x-4 mb-4">
									<div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center">
										<MessageCircle className="w-6 h-6 text-barbie-pink" />
									</div>
									<div>
										<h2 className="text-2xl lg:text-3xl font-bold text-gray-800">
											Book Your
										</h2>
										<p className="text-xl lg:text-2xl text-barbie-pink italic font-bold">
											Dream Session
										</p>
									</div>
								</div>
								<p className="text-gray-600 leading-relaxed">
									Tell us about your vision and let our experts bring it to life
								</p>
							</motion.div>

							{/* Form Fields */}
							<form onSubmit={handleSubmit} className="space-y-6">
								<div className="grid md:grid-cols-2 gap-6">
									<div className="space-y-2">
										<label className="text-gray-700 font-semibold flex items-center space-x-2">
											<Star className="w-4 h-4 text-barbie-pink" />
											<span>Your Beautiful Name *</span>
										</label>
										<input
											value={formData.name}
											onChange={(e) =>
												handleInputChange("name", e.target.value)
											}
											placeholder="Enter your name"
											required
											className="w-full h-12 px-4 border-2 border-pink-200 focus:border-barbie-pink rounded-xl bg-white/90 focus:outline-none"
										/>
									</div>

									<div className="space-y-2">
										<label className="text-gray-700 font-semibold flex items-center space-x-2">
											<Phone className="w-4 h-4 text-barbie-pink" />
											<span>Phone Number *</span>
										</label>
										<input
											type="tel"
											value={formData.phone}
											onChange={(e) =>
												handleInputChange("phone", e.target.value)
											}
											placeholder="+91 98765 43210"
											required
											className="w-full h-12 px-4 border-2 border-pink-200 focus:border-barbie-pink rounded-xl bg-white/90 focus:outline-none"
										/>
									</div>
								</div>

								<div className="grid md:grid-cols-2 gap-6">
									<div className="space-y-2">
										<label className="text-gray-700 font-semibold flex items-center space-x-2">
											<Mail className="w-4 h-4 text-barbie-text" />
											<span>Email Address</span>
										</label>
										<input
											type="email"
											value={formData.email}
											onChange={(e) =>
												handleInputChange("email", e.target.value)
											}
											placeholder="your@email.com"
											className="w-full h-12 px-4 border-2 border-pink-200 focus:border-barbie-pink rounded-xl bg-white/90 focus:outline-none"
										/>
									</div>

									<div className="space-y-2">
										<label className="text-gray-700 font-semibold flex items-center space-x-2">
											<Calendar className="w-4 h-4 text-barbie-accent" />
											<span>Preferred Time</span>
										</label>
										<select
											value={formData.preferredTime}
											onChange={(e) =>
												handleInputChange("preferredTime", e.target.value)
											}
											className="w-full h-12 px-4 border-2 border-pink-200 focus:border-barbie-pink rounded-xl bg-white/90 focus:outline-none"
										>
											<option value="">Select preferred time</option>
											<option value="morning">
												Morning (10:00 AM - 12:00 PM)
											</option>
											<option value="afternoon">
												Afternoon (12:00 PM - 4:00 PM)
											</option>
											<option value="evening">
												Evening (4:00 PM - 8:00 PM)
											</option>
											<option value="flexible">Flexible</option>
										</select>
									</div>
								</div>

								<div className="space-y-2">
									<label className="text-gray-700 font-semibold flex items-center space-x-2">
										<Award className="w-4 h-4 text-barbie-royal" />
										<span>Desired Service</span>
									</label>
									<select
										value={formData.service}
										onChange={(e) =>
											handleInputChange("service", e.target.value)
										}
										className="w-full h-12 px-4 border-2 border-pink-200 focus:border-barbie-pink rounded-xl bg-white/90 focus:outline-none"
									>
										<option value="">Choose your service</option>
										{services.map((service, index) => (
											<option
												key={index}
												value={service.toLowerCase().replace(/\s+/g, "-")}
											>
												{service}
											</option>
										))}
									</select>
								</div>

								<div className="space-y-2">
									<label className="text-gray-700 font-semibold flex items-center space-x-2">
										<Heart className="w-4 h-4 text-barbie-pink" />
										<span>Tell Us Your Beauty Dreams</span>
									</label>
									<textarea
										value={formData.message}
										onChange={(e) =>
											handleInputChange("message", e.target.value)
										}
										placeholder="Describe your vision, special requests, or any questions you have..."
										rows={4}
										className="w-full px-4 py-3 border-2 border-pink-200 focus:border-barbie-pink rounded-xl bg-white/90 focus:outline-none resize-none"
									/>
								</div>

								<button
									type="submit"
									disabled={isSubmitting}
									className="w-full h-14 bg-barbie-bg hover:bg-barbie-text text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
								>
									{isSubmitting ? (
										<span className="flex items-center justify-center">
											<Loader2 className="mr-3 h-5 w-5 animate-spin" />
											Creating Your Beauty Experience...
										</span>
									) : isSubmitted ? (
										<span className="flex items-center justify-center">
											<Check className="mr-3 h-5 w-5" />
											Message Sent Successfully! We'll Call You Soon ✨
										</span>
									) : (
										<span className="flex items-center justify-center">
											<Send className="mr-3 h-5 w-5" />
											Book My Beauty Session
											<ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform" />
										</span>
									)}
								</button>
							</form>
						</div>
					</motion.div>

					{/* Sidebar Info */}
					<motion.div
						className="lg:col-span-1"
						initial={{ opacity: 0, x: 60 }}
						animate={
							isFormInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 60 }
						}
						transition={{ duration: 1, delay: 0.3 }}
					>
						<div className="sticky top-8 space-y-6">
							{/* Why Choose Us */}
							<div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/50">
								<h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
									<Sparkles className="w-5 h-5 text-barbie-pink" />
									<span>Why Choose Us?</span>
								</h3>
								<div className="space-y-3">
									{[
										"Expert beauticians with 8+ years experience",
										"Premium quality products & equipment",
										"Personalized beauty consultations",
										"Hygienic & comfortable environment",
										"Flexible appointment scheduling",
									].map((benefit, index) => (
										<div key={index} className="flex items-start space-x-2">
											<div className="w-5 h-5 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
												<Check className="w-3 h-3 text-barbie-pink" />
											</div>
											<p className="text-gray-600 text-sm leading-relaxed">
												{benefit}
											</p>
										</div>
									))}
								</div>
							</div>

							{/* Quick Contact */}
							<div className="bg-gray-800 rounded-2xl p-6 text-white shadow-xl">
								<h3 className="text-xl font-bold mb-4 flex items-center space-x-2">
									<Phone className="w-5 h-5 text-barbie-pink" />
									<span>Need Immediate Help?</span>
								</h3>
								<p className="text-gray-300 mb-4 text-sm">
									Call us now for instant booking and consultation
								</p>
								<motion.a
									href="tel:+919634633483"
									className="block w-full bg-barbie-bg hover:bg-barbie-text text-white text-center py-3 rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl"
									whileHover={{ scale: 1.02 }}
									whileTap={{ scale: 0.98 }}
								>
									Call +91 9634633483
								</motion.a>
							</div>
						</div>
					</motion.div>
				</div>

				{/* Google Map Section */}
				<motion.div
					ref={mapRef}
					className="mt-20"
					initial={{ opacity: 0, y: 60 }}
					animate={isMapInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
					transition={{ duration: 1 }}
				>
					<div className="text-center mb-12">
						<h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
							Find Your Way to
							<span className="block text-barbie-pink italic">
								Beauty Paradise
							</span>
						</h2>
						<p className="text-lg text-gray-600 max-w-2xl mx-auto">
							Located in the heart of Dehradun, easily accessible with ample
							parking
						</p>
					</div>

					<motion.div
						className="relative overflow-hidden rounded-2xl shadow-2xl border-4 border-white"
						initial={{ opacity: 0, scale: 0.95 }}
						animate={
							isMapInView
								? { opacity: 1, scale: 1 }
								: { opacity: 0, scale: 0.95 }
						}
						transition={{ duration: 1, delay: 0.6 }}
					>
						<iframe
							src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3443.175!2d78.0322!3d30.3165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDE4JzU5LjQiTiA3OMKwMDEnNTUuOSJF!5e0!3m2!1sen!2sin!4v1234567890"
							width="100%"
							height="500"
							style={{ border: 0 }}
							allowFullScreen
							loading="lazy"
							referrerPolicy="no-referrer-when-downgrade"
							className="w-full"
							title="PRIARA SCHOOL OF BEAUTY AND SALON Location"
						/>

						{/* Map Overlay Info */}
						<div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-xl px-6 py-4 shadow-xl max-w-sm">
							<div className="flex items-center space-x-3">
								<div className="w-4 h-4 bg-barbie-pink rounded-full animate-pulse" />
								<div>
									<p className="text-gray-800 font-bold">PRIARA SCHOOL OF BEAUTY AND SALON</p>
									<p className="text-gray-600 text-sm">
										Your Beauty Destination
									</p>
								</div>
							</div>
						</div>

						<motion.a
							href="https://maps.google.com/?q=1+Engineer's+Enclave+GMS+Road+Dehradun"
							target="_blank"
							rel="noopener noreferrer"
							className="absolute top-6 right-6 bg-barbie-bg text-white px-6 py-3 rounded-xl font-bold shadow-xl hover:bg-barbie-text transition-all duration-300 flex items-center space-x-2"
							whileHover={{ scale: 1.05 }}
						>
							<span>Get Directions</span>
							<ArrowRight className="w-4 h-4" />
						</motion.a>
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
}
