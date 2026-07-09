"use client";
import { Clock, MessageCircle } from "lucide-react";
import type React from "react";

type Service = {
	key: string;
	title: string;
	subtitle: string;
	icon: React.ComponentType<{ size?: number; className?: string }>;
	image: string;
};

type Package = {
	name: string;
	price: number;
	mrp: number;
	items: string[];
	tag?: string;
	message: string;
};

import {
	PRE_BRIDAL_PACKAGES as packages,
	PRE_BRIDAL_SERVICES as services,
} from "@/lib/data";

const currency = new Intl.NumberFormat("en-IN", {
	style: "currency",
	currency: "INR",
	maximumFractionDigits: 0,
}).format;

const savePct = (price: number, mrp: number) =>
	mrp ? Math.round(((mrp - price) / mrp) * 100) : 0;

function Tile({
	s,
	span = "col-span-2 row-span-2",
}: { s: Service; span?: string }) {
	const Icon = s.icon;
	return (
		<div
			className={`${span} relative overflow-hidden rounded-2xl shadow-lg group`}
		>
			<img
				src={s.image}
				alt={s.title}
				className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
			/>
			<div
				className="absolute inset-0 bg-gradient-to-t from-black/50 to-black/20 group-hover:from-black/60 group-hover:to-black/30 transition-colors"
				aria-hidden
			/>
			<div className="relative z-10 p-4 md:p-5 h-full flex flex-col justify-between text-white">
				<div className="flex items-start gap-3">
					<div className="inline-flex items-center justify-center rounded-xl p-2 bg-barbie-champagne/80 backdrop-blur-sm shadow-md">
						<Icon size={18} className="text-barbie-accent" />
					</div>
					<div>
						<h3 className="text-lg md:text-xl font-semibold leading-tight">
							{s.title}
						</h3>
						<p className="text-white/90 text-xs md:text-sm">{s.subtitle}</p>
					</div>
				</div>
				<div className="mt-3">
					<span className="inline-block rounded-full bg-barbie-gradient-primary text-barbie-light-text px-3 py-1 text-xs font-medium shadow">
						PRIARA School
					</span>
				</div>
			</div>
		</div>
	);
}

function PackageCard({
	data,
	highlight = false,
}: { data: Package; highlight?: boolean }) {
	const pct = savePct(data.price, data.mrp);
	return (
		<div
			className={`rounded-2xl shadow-lg p-5 transition-all duration-300 ${
				highlight
					? "bg-barbie-gradient-luxury text-barbie-dark-text hover:shadow-barbie-glow"
					: "bg-gradient-to-br from-white to-barbie-cream border border-barbie-soft text-barbie-dark-text hover:shadow-barbie-subtle"
			}`}
		>
			{/* Header */}
			<div className="flex items-start justify-between">
				<div>
					<h3 className="text-xl font-bold font-serif bg-gradient-to-r from-barbie-text via-barbie-glow to-barbie-accent bg-clip-text text-transparent">
						{data.name} Package
					</h3>
					{data.tag && (
						<div className="text-sm font-medium mt-1">{data.tag}</div>
					)}
				</div>

				{/* Pricing */}
				<div className="text-right">
					<div className="text-2xl font-extrabold text-barbie-dark-text">
						{currency(data.price)}
					</div>
					<div className="flex items-center justify-end gap-2 mt-1">
						<span className="text-sm text-muted-foreground line-through">
							{currency(data.mrp)}
						</span>
						<span className="text-xs font-bold bg-barbie-accent text-white px-2 py-0.5 rounded-full shadow-sm">
							Save {pct}%
						</span>
					</div>
				</div>
			</div>

			{/* Items list */}
			<ul className="mt-4 grid gap-2 text-sm">
				{data.items.map((it, idx) => (
					<li key={idx} className="flex items-start gap-2">
						<span
							className="mt-1 h-2 w-2 rounded-full bg-barbie-accent shadow-sm"
							aria-hidden
						/>
						<span>{it}</span>
					</li>
				))}
			</ul>

			{/* Footer */}
			<div className="mt-5 flex items-center justify-between gap-3">
				<div className="text-xs flex items-center gap-2 text-muted-foreground">
					<Clock size={14} /> <span>Limited-time offer</span>
				</div>
				<a
					className="rounded-full px-4 py-2 text-sm inline-flex items-center gap-2 bg-[#25D366] text-white hover:bg-[#128C7E] transition-colors shadow-md"
					href={`https://wa.me/919634633483?text=${encodeURIComponent(
						data.message,
					)}`}
					target="_blank"
					rel="noreferrer"
				>
					<MessageCircle size={16} /> WhatsApp
				</a>
			</div>
		</div>
	);
}

export default function PreBridalCollage() {
	return (
		<div className="min-h-screen w-full bg-barbie-gradient-soft p-4 md:p-10">
			<header className="mx-auto max-w-6xl mb-8 md:mb-12 text-center">
				<h1 className="text-3xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-barbie-text via-barbie-glow to-barbie-accent bg-clip-text text-transparent font-serif">
					Pre-Bridal Collection
				</h1>
			</header>

			<main className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8">
				{/* Collage */}
				<section className="order-2 lg:order-1">
					<div className="grid grid-cols-6 auto-rows-[120px] gap-3 md:gap-4">
						<Tile s={services[0]} span="col-span-6 row-span-3" />
						<Tile s={services[1]} span="col-span-3 row-span-3" />
						<Tile s={services[2]} span="col-span-3 row-span-2" />
						<Tile s={services[3]} span="col-span-3 row-span-2" />
						<Tile s={services[4]} span="col-span-6 row-span-3" />
					</div>
				</section>

				{/* Packages */}
				<section className="order-1 lg:order-2 space-y-6">
					{packages.map((p, i) => (
						<PackageCard key={p.name} data={p} highlight={i === 1} />
					))}
				</section>
			</main>
		</div>
	);
}
