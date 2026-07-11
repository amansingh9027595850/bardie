import { FOOTER_DATA } from "@/lib/data";
import { Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";

const Footer = () => {
	return (
		<footer className="bg-barbie-bg text-white">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
					<div className="space-y-6">
						<div className="inline-block bg-white p-3 rounded-2xl shadow-md border border-white/10 mb-2">
							<img
								src={FOOTER_DATA.brand.logo}
								alt="PRIARA SCHOOL OF BEAUTY AND SALON"
								className="h-24 md:h-28 w-auto object-contain rounded-lg"
							/>
						</div>
						<p className="text-white/90 leading-relaxed">
							{FOOTER_DATA.brand.description}
						</p>
						<div className="flex space-x-4">
							{FOOTER_DATA.social.map((social) => {
								const Icon = social.icon;
								return (
									<a
										key={social.name}
										href={social.url}
										className="w-10 h-10 bg-white/20 hover:bg-white rounded-full flex items-center justify-center transition-colors group"
										target="_blank"
										rel="noopener noreferrer"
										aria-label={social.name}
									>
										<Icon className="h-4 w-4 text-white group-hover:text-barbie-bg transition-colors" />
									</a>
								);
							})}
						</div>
					</div>

					<div className="space-y-6">
						<h4 className="text-lg font-serif text-white">Contact</h4>
						<div className="space-y-4">
							{FOOTER_DATA.contact.map((item, index) => {
								const Icon = item.icon;
								return (
									<div
										key={index}
										className="flex items-start space-x-3 group cursor-pointer"
										onClick={item.action}
										onKeyDown={(e) => {
											if (e.key === "Enter" || e.key === " ") {
												item.action();
											}
										}}
										role="button"
										tabIndex={0}
									>
										<Icon className="h-4 w-4 text-barbie-cream mt-1 flex-shrink-0 group-hover:text-white transition-colors" />
										<div className="text-white/90">
											<p className="group-hover:text-white transition-colors">
												{item.primary}
											</p>
											<p className="text-sm text-white/70">{item.secondary}</p>
										</div>
									</div>
								);
							})}
						</div>
					</div>

					<div className="space-y-6">
						<h4 className="text-lg font-serif text-white">
							<Clock className="w-4 h-4 inline mr-2 text-barbie-cream" />
							Hours
						</h4>
						<div className="space-y-3">
							<div className="text-white/90 text-sm">
								<p>{FOOTER_DATA.hours.regular.days}</p>
								<p className="text-white/70">
									{FOOTER_DATA.hours.regular.time}
								</p>
							</div>
							<div className="text-white/90 text-sm">
								<p className="text-barbie-cream">{FOOTER_DATA.hours.note}</p>
							</div>
						</div>
					</div>

					<div className="space-y-6">
						<h4 className="text-lg font-serif text-white">Quick Links</h4>
						<ul className="space-y-3">
							{FOOTER_DATA.links.map((link) => (
								<li key={link.label}>
									<Link
										to={link.path}
										className="text-white/90 hover:text-white transition-colors"
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</div>
				</div>

				<div className="border-t border-white/30 mt-12 md:mt-16 pt-8">
					<div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
						<p className="text-white/80 text-sm text-center md:text-left">
							© {new Date().getFullYear()} {FOOTER_DATA.brand.name}. All rights reserved.
						</p>
						<a
							href={FOOTER_DATA.poweredBy.url}
							target="_blank"
							rel="noopener noreferrer"
							className="text-white/80 hover:text-white text-sm transition-colors"
						>
							Powered by {FOOTER_DATA.poweredBy.name}
						</a>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
