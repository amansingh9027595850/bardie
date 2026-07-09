import { Award, Heart, Star, Users } from "lucide-react";

const StatSection = () => {
	const stats = [
		{ number: "8+", label: "Years of Excellence", icon: Award },
		{ number: "5,000+", label: "Happy Clients", icon: Heart },
		{ number: "100+", label: "Course Graduates", icon: Users },
		{ number: "98%", label: "Client Satisfaction", icon: Star },
	];

	return (
		<section className="py-10 md:py-14 lg:py-16 bg-charcoal text-white relative overflow-hidden">
			<div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
					{stats.map((stat, index) => (
						<div
							key={index}
							className="text-center space-y-2 md:space-y-3 group"
						>
							<div className="w-10 h-10 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-barbie-accent/20 rounded-full flex items-center justify-center mx-auto transition-all duration-300 group-hover:bg-barbie-accent/30 group-hover:scale-105">
								<stat.icon className="h-5 w-5 md:h-6 md:w-6 lg:h-7 lg:w-7 text-barbie-accent group-hover:text-barbie-soft transition-colors duration-300" />
							</div>

							<div className="text-responsive-md lg:text-responsive-lg font-serif text-barbie-soft font-bold">
								{stat.number}
							</div>

							<div className="text-[10px] md:text-sm lg:text-base text-white/80 tracking-wide leading-tight px-1">
								{stat.label}
							</div>
						</div>
					))}
				</div>
			</div>

			<div className="absolute top-10 left-10 w-3 h-3 md:w-4 md:h-4 rounded-full bg-barbie-soft/20 animate-pulse-soft" />
			<div className="absolute bottom-10 right-10 w-4 h-4 md:w-5 md:h-5 rounded-full bg-barbie-accent/30 animate-float" />
		</section>
	);
};

export default StatSection;
