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

export const slideVariants = {
	hidden: {
		opacity: 0,
		x: -100,
		scale: 0.8,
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

export const floatingAnimation = {
	y: [0, -30, 0],
	rotate: [0, 180, 360],
	transition: {
		duration: 8,
		repeat: Number.POSITIVE_INFINITY,
		ease: "easeInOut",
	},
};

export const heartAnimation = {
	y: [0, -20, 0],
	x: [0, 20, 0],
	transition: {
		duration: 6,
		repeat: Number.POSITIVE_INFINITY,
		ease: "easeInOut",
	},
};
