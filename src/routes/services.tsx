import ServicesSection from "@/components/ServicesSection";
import { ServicesHero } from "@/components/service-hero";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/services")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div>
			<ServicesHero />
			<ServicesSection showHeader={false} />
		</div>
	);
}
