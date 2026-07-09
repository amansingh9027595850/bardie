import AboutUs from "@/components/About";
import { AboutHero } from "@/components/About-hero";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div>
			<AboutHero />
			<AboutUs />
		</div>
	);
}
