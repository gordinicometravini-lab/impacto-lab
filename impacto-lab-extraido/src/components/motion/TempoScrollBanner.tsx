import { useEffect, useRef, useState } from "react";
import tempoBoxeo from "../../assets/tempo-boxeo.jpg";

export const TempoScrollBanner = () => {
	const runwayRef = useRef<HTMLDivElement>(null);
	const frameRef = useRef<HTMLDivElement>(null);
	const [progress, setProgress] = useState(0.5);
	const [frameWidth, setFrameWidth] = useState(1200);
	const [reducedMotion, setReducedMotion] = useState(
		() =>
			typeof window !== "undefined" &&
			window.matchMedia("(prefers-reduced-motion: reduce)").matches,
	);

	useEffect(() => {
		const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
		const onMq = () => setReducedMotion(mq.matches);
		mq.addEventListener("change", onMq);
		return () => mq.removeEventListener("change", onMq);
	}, []);

	useEffect(() => {
		const runway = runwayRef.current;
		const frame = frameRef.current;
		if (!runway || !frame) return;

		const updateWidth = () => setFrameWidth(frame.clientWidth || 1200);

		const ro = new ResizeObserver(updateWidth);
		ro.observe(frame);
		updateWidth();

		document.fonts?.ready.then(updateWidth).catch(() => {});

		let rafId: number | null = null;

		const update = () => {
			rafId = null;
			const rect = runway.getBoundingClientRect();
			const maxScroll = runway.offsetHeight - frame.clientHeight;
			if (maxScroll <= 0) return;
			const p = Math.max(0, Math.min(1, -rect.top / maxScroll));
			setProgress(p);
		};

		const handleScroll = () => {
			if (rafId !== null) return;
			rafId = requestAnimationFrame(update);
		};

		if (!reducedMotion) {
			window.addEventListener("scroll", handleScroll, { passive: true });
			update();
		}

		return () => {
			window.removeEventListener("scroll", handleScroll);
			ro.disconnect();
			if (rafId !== null) cancelAnimationFrame(rafId);
		};
	}, [reducedMotion]);

	const p = reducedMotion ? 0.5 : progress;
	const offsetTop = -(p - 0.5) * frameWidth * 0.8;
	const offsetBottom = (p - 0.5) * frameWidth * 0.8;

	const phraseTop = "IMPACTO LAB · CÓRDOBA · ".repeat(4);
	const phraseBottom = "BOXEO · FUERZA · ACONDICIONAMIENTO · ".repeat(5);

	return (
		<section
			ref={runwayRef}
			className={`relative w-full bg-[#09090b] ${reducedMotion ? "h-[100svh]" : "h-[250svh]"}`}
		>
			<div
				ref={frameRef}
				className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#09090b] select-none"
			>
				{/* Accessible name (expose headline once) */}
				<h2 className="sr-only">
					IMPACTO LAB — Boxeo, Fuerza y Acondicionamiento en Córdoba
				</h2>
				{/* Photo cover */}
				<div className="absolute inset-0 z-0 overflow-hidden">
					<img
						src={tempoBoxeo}
						alt=""
						className="w-full h-full object-cover opacity-65"
						fetchPriority="high"
						loading="eager"
					/>
					<div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/80 via-[#09090b]/45 to-[#09090b]/75" />
					<div className="absolute inset-0 bg-gradient-to-r from-[#09090b] via-[#09090b]/85 to-transparent" />
				</div>
				<div className="absolute top-6 left-6 sm:left-10 z-20 flex items-center gap-2">
					<span className="text-xs uppercase tracking-widest text-[#a1a1aa] font-semibold">
						IMPACTO LAB
					</span>
					<span
						className="w-1.5 h-1.5 rounded-full bg-[#dc2626]"
						aria-hidden="true"
					/>
					<span className="text-xs uppercase tracking-widest text-[#a1a1aa]">
						Córdoba Capital
					</span>
				</div>
				<div
					className="absolute top-6 right-6 sm:right-10 z-20 text-[#dc2626]"
					aria-hidden="true"
				>
					<svg
						className="h-7 w-7 will-change-transform"
						viewBox="0 0 24 24"
						fill="currentColor"
					>
						<title>Icono de rotación</title>
						<path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
					</svg>
				</div>
				<div className="absolute inset-0 z-10 pointer-events-none">
					<div
						className="absolute whitespace-nowrap uppercase font-black tracking-tighter text-white"
						style={{
							fontSize: "clamp(2.25rem, 6vw, 4.75rem)",
							lineHeight: 1,
							top: "25%",
							left: "-26%",
							WebkitTextStroke: "1.5px #dc2626",
							color: "#09090b",
							transform: `translate3d(${offsetTop}px,0,0)`,
							willChange: "transform",
							fontFamily: "Inter, system-ui, -apple-system, sans-serif",
						}}
						aria-hidden="true"
					>
						{phraseTop}
					</div>
					<div
						className="absolute whitespace-nowrap uppercase font-black tracking-tighter text-white"
						style={{
							fontSize: "clamp(2.25rem, 6vw, 4.75rem)",
							lineHeight: 1,
							top: "calc(25% + clamp(2.25rem, 6vw, 4.75rem))",
							left: "-26%",
							WebkitTextStroke: "1.5px #dc2626",
							color: "#09090b",
							transform: `translate3d(${offsetBottom}px,0,0)`,
							willChange: "transform",
							fontFamily: "Inter, system-ui, -apple-system, sans-serif",
						}}
						aria-hidden="true"
					>
						{phraseBottom}
					</div>
				</div>
				<div className="absolute bottom-6 left-6 sm:left-10 z-20 inline-flex items-center gap-2 rounded-full bg-[#09090b]/90 backdrop-blur-md border border-white/15 px-4 py-1.5 text-[11px] font-bold tracking-[0.18em] text-white shadow-xl">
					Deslizá para explorar
				</div>
				<a
					href="#programas"
					className="sr-only focus:not-sr-only focus:absolute focus:bottom-6 focus:left-1/2 focus:-translate-x-1/2 focus:z-30 focus:inline-flex focus:min-h-[44px] focus:items-center focus:px-5 focus:py-2.5 focus:rounded-full focus:bg-[#dc2626] focus:text-white focus:font-semibold"
				>
					Saltar a Programas
				</a>
			</div>
		</section>
	);
};
