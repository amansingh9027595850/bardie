import { ContactHero } from "@/components/contact-section/contact-hero";
import { ContactSection } from "@/components/contact-section/contact-section";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div>
			<ContactHero />
			<ContactSection />
		</div>
	);
}
