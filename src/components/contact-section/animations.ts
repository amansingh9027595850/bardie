export const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.2,
			delayChildren: 0.3,
		},
	},
};

export const slideInVariants = {
	hidden: {
		opacity: 0,
		x: -60,
		scale: 0.9,
	},
	visible: {
		opacity: 1,
		x: 0,
		scale: 1,
		transition: {
			duration: 0.8,
			ease: [0.25, 0.46, 0.45, 0.94] as const,
		},
	},
};

export const fadeInVariants = {
	hidden: { opacity: 0, y: 40 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 1 },
	},
};

export const floatingVariants = {
	animate: {
		y: [0, -20, 0],
		rotate: [0, 10, -10, 0],
		transition: {
			duration: 6,
			repeat: Number.POSITIVE_INFINITY,
			ease: "easeInOut",
		},
	},
};
