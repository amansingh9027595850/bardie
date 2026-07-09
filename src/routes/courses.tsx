import { CoursesHero } from "@/components/course-section/course-hero";
import { CourseSection } from "@/components/course-section/course-section";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/courses")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div>
			{" "}
			<CoursesHero />
			<CourseSection
				variant="full"
				showFilters={true}
				showCTA={true}
				showHeader={false}
			/>
		</div>
	);
}
