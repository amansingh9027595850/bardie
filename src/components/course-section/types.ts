import type React from "react";

export interface Course {
	icon: React.ComponentType<{ className?: string }>;
	title: string;
	description: string;
	duration: string;
	level: string;
	category: string;
	image: string;
	includes: string[];
	rating: string;
	popular?: boolean;
	featured?: boolean;
	color?: string;
	whatsappNumber?: string;
	inquiryMessage?: string;
}

export interface Filter {
	id: string;
	label: string;
	icon: React.ComponentType<{ className?: string }>;
}

export interface CourseSectionProps {
	variant?: "homepage" | "full";
	showFilters?: boolean;
	maxCourses?: number;
	showCTA?: boolean;
	showHeader?: boolean;
	whatsappNumber?: string;
	inquiryMessage?: string;
	onCourseSelect?: (course: Course) => void;
}
