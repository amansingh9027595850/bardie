import type React from "react";
export interface ContactInfo {
	icon: React.ComponentType<{ className?: string }>;
	label: string;
	value: string | string[];
	href?: string;
	gradient: string;
}

export interface ContactSectionProps {
	variant?: "homepage" | "full";
	showMap?: boolean;
	showForm?: boolean;
}
