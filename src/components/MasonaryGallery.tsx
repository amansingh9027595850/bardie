import { type MediaItem, mediaItems } from "@/lib/galleryData";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Crown, Eye, Heart, Pause, Play, Sparkles, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";


const useResponsiveColumns = () => {
	const [columns, setColumns] = useState(4);

	useEffect(() => {
		const updateColumns = () => {
			const width = window.innerWidth;
			if (width < 640)
				setColumns(1); // sm
			else if (width < 1024)
				setColumns(2); // lg
			else if (width < 1280)
				setColumns(3); // xl
			else setColumns(4); // xl+
		};

		updateColumns();
		window.addEventListener("resize", updateColumns, { passive: true });
		return () => window.removeEventListener("resize", updateColumns);
	}, []);

	return columns;
};


const useIntersectionObserver = <T extends Element>(
	ref: React.RefObject<T | null>,
	options: IntersectionObserverInit = {},
) => {
	const [isIntersecting, setIsIntersecting] = useState(false);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;

		const observer = new IntersectionObserver(([entry]) => {
			setIsIntersecting(entry.isIntersecting);
		}, options);

		observer.observe(el);
		return () => observer.disconnect();
	}, [ref, options]);

	return isIntersecting;
};


function useInfiniteLoadTrigger<T extends Element>(
	ref: React.RefObject<T | null>,
	onTrigger: () => void,
) {
	useEffect(() => {
		const el = ref.current;
		if (!el) return;

		let locked = false;
		const unlock = () => {
			locked = false;
		};
		const tryTrigger = () => {
			if (!locked) {
				locked = true;
				onTrigger();
				setTimeout(unlock, 250); // debounce bursts
			}
		};

		// IntersectionObserver path
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) tryTrigger();
			},
			{ rootMargin: "800px", threshold: 0.01 },
		);
		observer.observe(el);

		// Scroll + resize fallback (handles throttled IO on mobile)
		const onScroll = () => {
			const rect = el.getBoundingClientRect();
			if (rect.top <= window.innerHeight + 800) tryTrigger();
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll, { passive: true });

		// fire once on mount (in case we render short page)
		onScroll();

		return () => {
			observer.disconnect();
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
		};
	}, [ref, onTrigger]);
}


type MaybeAspect = number | string | undefined;
const getAspect = (m: MediaItem): string => {

	// @ts-ignore optional fields allowed at runtime
	if (m.aspectRatio) return String(m.aspectRatio);
	// @ts-ignore
	if (m.width && m.height) return `${m.width} / ${m.height}`;
	return m.type === "video" ? "16 / 9" : "4 / 5";
};


interface OptimizedImageProps {
	src: string;
	alt: string;
	className?: string;
	loading?: "lazy" | "eager";
	onLoad?: () => void;
	onError?: () => void;
	priority?: boolean;
	aspect?: MaybeAspect;
	immediate?: boolean; 
}

const OptimizedImage: React.FC<OptimizedImageProps> = ({
	src,
	alt,
	className = "",
	loading = "lazy",
	onLoad,
	onError,
	priority = false,
	aspect,
	immediate = false,
}) => {
	const [imgSrc, setImgSrc] = useState<string>("");
	const [isLoaded, setIsLoaded] = useState(false);
	const [hasError, setHasError] = useState(false);
	const holderRef = useRef<HTMLDivElement>(null);

	const isNear = useIntersectionObserver(holderRef, {
		rootMargin: "600px",
		threshold: 0.01,
	});

	// reset when src changes
	useEffect(() => {
		setImgSrc("");
		setIsLoaded(false);
		setHasError(false);
	}, [src]);

	// start loading once near, priority or immediate (first 12)
	useEffect(() => {
		if (immediate || priority || isNear) setImgSrc(src);
	}, [src, immediate, priority, isNear]);

	const handleLoad = useCallback(() => {
		setIsLoaded(true);
		onLoad?.();
	}, [onLoad]);

	const handleError = useCallback(() => {
		if (!hasError) {
			setHasError(true);
			onError?.();
		}
	}, [hasError, onError]);

	return (
		<div
			ref={holderRef}
			className="relative overflow-hidden rounded-2xl"
			style={aspect ? { aspectRatio: String(aspect) } : undefined}
		>
			{imgSrc ? (
				<img
					src={imgSrc}
					alt={alt}
					className={`w-full h-full object-cover transition-opacity duration-300 ${
						isLoaded ? "opacity-100" : "opacity-0"
					} ${className}`}
					loading={immediate ? "eager" : loading}
					onLoad={handleLoad}
					onError={handleError}
					decoding="async"
				/>
			) : (
				<div className="w-full h-full bg-gray-200 animate-pulse min-h-[200px]" />
			)}

			{imgSrc && !isLoaded && !hasError && (
				<div className="absolute inset-0 bg-gray-200 animate-pulse rounded-2xl" />
			)}

			{hasError && (
				<div className="absolute inset-0 bg-gray-100 flex items-center justify-center rounded-2xl">
					<div className="text-center p-4">
						<Eye className="w-8 h-8 mx-auto mb-2 text-gray-400" />
						<p className="text-xs text-gray-600">Image unavailable</p>
					</div>
				</div>
			)}
		</div>
	);
};


interface OptimizedVideoProps {
	src: string;
	alt: string;
	className?: string;
	autoPlay?: boolean;
	priority?: boolean;
	aspect?: MaybeAspect;
	immediate?: boolean; 
}

const OptimizedVideo: React.FC<OptimizedVideoProps> = ({
	src,
	alt,
	className = "",
	autoPlay = false,
	priority = false,
	aspect,
	immediate = false,
}) => {
	const [isPlaying, setIsPlaying] = useState(autoPlay);
	const [isLoaded, setIsLoaded] = useState(false);
	const [hasError, setHasError] = useState(false);
	const [showControls, setShowControls] = useState(false);
	const [shouldLoad, setShouldLoad] = useState(priority || immediate);
	const videoRef = useRef<HTMLVideoElement>(null);
	const containerRef = useRef<HTMLDivElement>(null);

	const isNear = useIntersectionObserver(containerRef, {
		rootMargin: "600px",
		threshold: 0.01,
	});

	// reset when src changes
	useEffect(() => {
		setIsLoaded(false);
		setHasError(false);
		setShouldLoad(priority || immediate);
	}, [src, priority, immediate]);

	useEffect(() => {
		if (priority || immediate || isNear) setShouldLoad(true);
	}, [priority, immediate, isNear]);

	const getVideoType = useCallback((videoSrc: string): string => {
		const ext = videoSrc.split(".").pop()?.toLowerCase();
		switch (ext) {
			case "mp4":
				return "video/mp4";
			case "mov":
				return "video/quicktime";
			case "webm":
				return "video/webm";
			case "ogg":
				return "video/ogg";
			default:
				return "video/mp4";
		}
	}, []);

	const togglePlay = useCallback(
		async (e: React.MouseEvent) => {
			e.stopPropagation();
			if (videoRef.current && !hasError && isLoaded) {
				try {
					if (isPlaying) videoRef.current.pause();
					else await videoRef.current.play();
				} catch (err) {
					console.error("Video play error:", err);
				}
			}
		},
		[isPlaying, hasError, isLoaded],
	);

	return (
		<div
			ref={containerRef}
			className="relative overflow-hidden rounded-2xl"
			style={aspect ? { aspectRatio: String(aspect) } : undefined}
			onMouseEnter={() => setShowControls(true)}
			onMouseLeave={() => setShowControls(false)}
		>
			{shouldLoad ? (
				<video
					ref={videoRef}
					className={`w-full h-full object-cover ${isLoaded ? "opacity-100" : "opacity-0"} ${className}`}
					preload="metadata"
					muted
					loop
					playsInline
					onLoadedData={() => {
						setIsLoaded(true);
						setHasError(false);
					}}
					onPlay={() => setIsPlaying(true)}
					onPause={() => setIsPlaying(false)}
					onError={() => {
						setHasError(true);
						setIsLoaded(true);
					}}
					style={{ backgroundColor: "#f3f4f6" }}
					aria-label={alt}
				>
					<source src={src} type={getVideoType(src)} />
				</video>
			) : (
				<div className="w-full h-full bg-gray-200 animate-pulse min-h-[200px]" />
			)}

			{shouldLoad && !isLoaded && !hasError && (
				<div className="absolute inset-0 bg-gray-200 animate-pulse rounded-2xl flex items-center justify-center">
					<div className="w-8 h-8 border-2 border-pink-500 border-t-transparent rounded-full animate-spin" />
				</div>
			)}

			{hasError && (
				<div className="absolute inset-0 bg-gray-100 flex items-center justify-center rounded-2xl">
					<div className="text-center p-4">
						<Play className="w-12 h-12 mx-auto mb-2 text-gray-400" />
						<p className="text-sm text-gray-600">Video unavailable</p>
					</div>
				</div>
			)}

			{shouldLoad && !hasError && isLoaded && (
				<div
					className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
						showControls || !isPlaying
							? "bg-black/20 opacity-100"
							: "bg-black/0 opacity-0"
					}`}
				>
					<motion.button
						onClick={togglePlay}
						className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg"
						whileHover={{ scale: 1.1 }}
						whileTap={{ scale: 0.95 }}
						aria-label={isPlaying ? "Pause video" : "Play video"}
					>
						{isPlaying ? (
							<Pause className="w-8 h-8 text-gray-700" />
						) : (
							<Play className="w-8 h-8 text-gray-700 ml-1" />
						)}
					</motion.button>
				</div>
			)}
		</div>
	);
};


export function MasonryGallery() {
	const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
	const [visibleItems, setVisibleItems] = useState(12); // initial batch = 12
	const [isLoading, setIsLoading] = useState(false);

	const galleryRef = useRef<HTMLDivElement>(null);
	const loadMoreRef = useRef<HTMLDivElement>(null);
	const isInView = useInView(galleryRef, { once: true, amount: 0.1 });
	const columns = useResponsiveColumns();

	// keep scroll anchored if user is at bottom when new items append
	const isNearBottom = () => {
		if (typeof window === "undefined") return false;
		const doc = document.documentElement;
		return doc.scrollHeight - (window.scrollY + window.innerHeight) < 200;
	};

	useInfiniteLoadTrigger(loadMoreRef, () => {
		if (visibleItems >= mediaItems.length || isLoading) return;
		const nearBottom = isNearBottom();
		let prevBottomGap = 0;

		if (typeof window !== "undefined" && nearBottom) {
			const doc = document.documentElement;
			prevBottomGap = doc.scrollHeight - (window.scrollY + window.innerHeight);
		}

		setIsLoading(true);
		setVisibleItems((prev) => Math.min(prev + 12, mediaItems.length));

		// tiny dwell for spinner visibility without feeling slow
		setTimeout(() => {
			setIsLoading(false);
			if (typeof window !== "undefined" && nearBottom) {
				// keep bottom anchored after DOM grows
				requestAnimationFrame(() => {
					const doc = document.documentElement;
					const newTop = Math.max(
						doc.scrollHeight - prevBottomGap - window.innerHeight,
						0,
					);
					window.scrollTo({ top: newTop, behavior: "auto" });
				});
			}
		}, 150);
	});

	const distributedItems = useMemo(() => {
		const visibleMedia = mediaItems.slice(0, visibleItems);
		const columnArrays: MediaItem[][] = Array.from(
			{ length: columns },
			() => [],
		);
		visibleMedia.forEach((item, idx) => {
			columnArrays[idx % columns].push(item);
		});
		return columnArrays;
	}, [visibleItems, columns]);

	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: { staggerChildren: 0.1, delayChildren: 0.2 },
		},
	};

	const columnVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: {
			opacity: 1,
			y: 0,
			transition: {
				duration: 0.6,
				ease: "easeOut" as const,
				staggerChildren: 0.1,
			},
		},
	};

	const itemVariants = {
		hidden: { opacity: 0, y: 20, scale: 0.95 },
		visible: {
			opacity: 1,
			y: 0,
			scale: 1,
			transition: { duration: 0.4, ease: "easeOut" as const },
		},
	};

	return (
		<section
			id="gallery"
			className="relative py-16 md:py-24 bg-gradient-to-br from-pink-50 to-pink-100 overflow-hidden"
		>
			{/* Background Elements */}
			<div className="absolute inset-0">
				<div className="absolute top-20 left-10 w-64 h-64 bg-pink-200/20 rounded-full blur-3xl" />
				<div className="absolute bottom-20 right-10 w-48 h-48 bg-pink-300/20 rounded-full blur-2xl" />
				<div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-100/10 rounded-full blur-3xl" />
			</div>

			{/* Floating Decorative Elements */}
			<motion.div
				animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
				transition={{
					duration: 6,
					repeat: Number.POSITIVE_INFINITY,
					ease: "easeInOut",
				}}
				className="absolute top-10 right-20 text-pink-300/30"
			>
				<Sparkles className="w-12 h-12" />
			</motion.div>

			<motion.div
				animate={{ y: [0, 10, 0], rotate: [0, -3, 0] }}
				transition={{
					duration: 8,
					repeat: Number.POSITIVE_INFINITY,
					ease: "easeInOut",
					delay: 1,
				}}
				className="absolute bottom-32 left-16 text-pink-400/30"
			>
				<Crown className="w-10 h-10" />
			</motion.div>

			<div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Header */}
				<motion.div
					className="text-center mb-16"
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
				>
					{/* <motion.div
            className="inline-flex items-center space-x-3 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-pink-200/30 mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Star className="w-4 h-4 text-pink-500" />
            <span className="text-pink-500 text-sm font-medium tracking-wide uppercase">Our Work</span>
            <Star className="w-4 h-4 text-pink-500" />
          </motion.div> */}

					<motion.h1
						className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-800 mb-6"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, delay: 0.4 }}
					>
						Beauty
						<span className="block text-pink-500 font-bold italic">
							Gallery
						</span>
					</motion.h1>

					<motion.p
						className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, delay: 0.6 }}
					>
						Discover our stunning transformations and artistic creations through
						photos and videos
					</motion.p>

					<motion.p
						className="text-sm text-gray-500 mt-4"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ delay: 1 }}
					>
						Showing {visibleItems} of {mediaItems.length} items
					</motion.p>
				</motion.div>

				{/* Masonry Grid */}
				<motion.div
					ref={galleryRef}
					className="flex gap-6"
					variants={containerVariants}
					initial="hidden"
					animate={isInView ? "visible" : "hidden"}
				>
					{distributedItems.map((columnItems, columnIndex) => (
						<motion.div
							key={columnIndex}
							className="flex-1 flex flex-col gap-6"
							variants={columnVariants}
						>
							{columnItems.map((media, itemIndex) => {
								const globalIndex = columnIndex + itemIndex * columns; // approximate index in full list for "immediate"
								const aspect = getAspect(media);
								const immediate = globalIndex < 12; // first 12 load without IO
								return (
									<motion.div
										key={media.id}
										variants={itemVariants}
										className="group cursor-pointer"
										onClick={() => setSelectedMedia(media)}
										whileHover={{ y: -8, scale: 1.02 }}
										transition={{ duration: 0.3, ease: "easeOut" }}
									>
										<div className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500">
											<div className="relative overflow-hidden">
												{media.type === "image" ? (
													<OptimizedImage
														src={media.src}
														alt={media.alt}
														className="transition-transform duration-700 group-hover:scale-110"
														loading={immediate ? "eager" : "lazy"}
														priority={immediate}
														immediate={immediate}
														aspect={aspect}
													/>
												) : (
													<OptimizedVideo
														src={media.src}
														alt={media.alt}
														className=""
														priority={immediate}
														immediate={immediate}
														aspect={aspect}
													/>
												)}

												<div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />

												<div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
													<motion.button
														className="w-14 h-14 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 hover:bg-white transition-colors shadow-xl"
														whileHover={{ scale: 1.15 }}
														whileTap={{ scale: 0.9 }}
													>
														<Eye className="w-6 h-6" />
													</motion.button>
												</div>

												{media.type === "video" && (
													<div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm rounded-lg px-2 py-1">
														<Play className="w-4 h-4 text-white" />
													</div>
												)}
											</div>
										</div>
									</motion.div>
								);
							})}
						</motion.div>
					))}
				</motion.div>

				{/* Load More Trigger + feedback */}
				{visibleItems < mediaItems.length && (
					<div ref={loadMoreRef} className="mt-20 text-center">
						<AnimatePresence mode="wait">
							{isLoading ? (
								<motion.div
									key="loading"
									initial={{ opacity: 0, y: 20 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: -20 }}
									className="flex items-center justify-center space-x-3"
								>
									<div className="w-8 h-8 border-3 border-pink-500 border-t-transparent rounded-full animate-spin" />
									<span className="text-gray-600 text-lg">
										Loading beautiful moments...
									</span>
								</motion.div>
							) : (
								<motion.div
									key="scroll"
									initial={{ opacity: 0, y: 20 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: -20 }}
									className="text-gray-500"
								>
									<p className="text-lg mb-2">More beauty awaits</p>
									<p className="text-sm">Scroll to discover more</p>
								</motion.div>
							)}
						</AnimatePresence>
					</div>
				)}

				{/* End Message */}
				{visibleItems >= mediaItems.length && (
					<motion.div
						className="mt-20 text-center"
						initial={{ opacity: 0, scale: 0.9 }}
						animate={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.6, ease: "easeOut" }}
					>
						<div className="inline-flex items-center space-x-2 bg-pink-50 px-6 py-3 rounded-full">
							<Heart className="w-5 h-5 text-pink-500" />
							<p className="text-gray-700 font-medium">
								You've seen all our beautiful work!
							</p>
							<Heart className="w-5 h-5 text-pink-500" />
						</div>
						<p className="text-gray-500 text-sm mt-3">
							Total: {mediaItems.length} masterpieces
						</p>
					</motion.div>
				)}
			</div>

			{/* Modal */}
			<AnimatePresence>
				{selectedMedia && (
					<motion.div
						className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						onClick={() => setSelectedMedia(null)}
					>
						<motion.div
							className="relative max-w-5xl max-h-[95vh] bg-white rounded-3xl overflow-hidden shadow-2xl"
							initial={{ scale: 0.7, opacity: 0, rotateY: -15 }}
							animate={{ scale: 1, opacity: 1, rotateY: 0 }}
							exit={{ scale: 0.7, opacity: 0, rotateY: 15 }}
							transition={{ duration: 0.4, ease: "easeOut" }}
							onClick={(e) => e.stopPropagation()}
						>
							<button
								onClick={() => setSelectedMedia(null)}
								className="absolute top-4 right-4 z-10 w-12 h-12 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-700 hover:bg-white transition-all hover:scale-110 shadow-lg"
								aria-label="Close"
							>
								<X className="w-6 h-6" />
							</button>

							<div className="relative">
								{selectedMedia.type === "image" ? (
									<OptimizedImage
										src={selectedMedia.src}
										alt={selectedMedia.alt}
										className=""
										loading="eager"
										priority
										immediate
										aspect={getAspect(selectedMedia)}
									/>
								) : (
									<OptimizedVideo
										src={selectedMedia.src}
										alt={selectedMedia.alt}
										className="bg-gray-100"
										priority
										immediate
										aspect={getAspect(selectedMedia)}
									/>
								)}
							</div>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</section>
	);
}
