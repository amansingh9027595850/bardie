import PreBridalCollage from "@/components/PreBridal";
import { PreBridalHero } from "@/components/PreBridalHero";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/pre-bridal")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div>
			<PreBridalHero />
			<PreBridalCollage />
		</div>
	);
}
