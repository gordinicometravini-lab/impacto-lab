import { useCallback, useEffect, useRef, useState } from "react";

type SedeId = "nueva-cordoba" | "cerro-rosas";

const LOCATIONS: Record<
	SedeId,
	{
		title: string;
		subtitle: string;
		description: string;
		address: string;
		image: string;
	}
> = {
	"nueva-cordoba": {
		title: "NUEVA CÓRDOBA",
		subtitle: "SEDE 01 · BOXEO & FUERZA",
		description:
			"Instalaciones de alto rendimiento con equipamiento profesional de boxeo y zona de fuerza libre.",
		address: "Av. Victoria Ocampo 1450",
		image: "/media/sede-nueva-cordoba.jpg",
	},
	"cerro-rosas": {
		title: "CERRO DE LAS ROSAS",
		subtitle: "SEDE 02 · ACONDICIONAMIENTO",
		description:
			"Espacio exclusivo enfocado en acondicionamiento físico avanzado, potencia y recuperación.",
		address: "Av. Del Libertador 4900",
		image: "/media/sede-cerro.jpg",
	},
};

export const SedesShiftPoster = () => {
	const [current, setCurrent] = useState<SedeId>("nueva-cordoba");
	const [next, setNext] = useState<SedeId>("cerro-rosas");
	const [phase, setPhase] = useState<"idle" | "p1" | "p2" | "p3">("idle");
	const [reduced, setReduced] = useState(false);
	const rafRef = useRef<number | null>(null);
	const startRef = useRef<number | null>(null);

	useEffect(() => {
		const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
		const onChange = () => setReduced(mq.matches);
		onChange();
		mq.addEventListener("change", onChange);
		return () => mq.removeEventListener("change", onChange);
	}, []);

	const cleanup = useCallback(() => {
		if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
		rafRef.current = null;
		startRef.current = null;
	}, []);

	useEffect(() => cleanup, [cleanup]);

	const trigger = () => {
		const target: SedeId =
			current === "nueva-cordoba" ? "cerro-rosas" : "nueva-cordoba";
		if (reduced) {
			setCurrent(target);
			setNext(target === "nueva-cordoba" ? "cerro-rosas" : "nueva-cordoba");
			setPhase("idle");
			return;
		}
		cleanup();
		setNext(target);
		setPhase("p1");
		startRef.current = performance.now();

		const animate = (now: number) => {
			if (startRef.current === null) return;
			const elapsed = now - startRef.current;

			if (elapsed < 600) {
				setPhase((prev) => (prev === "p1" ? prev : "p1"));
				rafRef.current = requestAnimationFrame(animate);
			} else if (elapsed < 1200) {
				setPhase((prev) => (prev === "p2" ? prev : "p2"));
				rafRef.current = requestAnimationFrame(animate);
			} else if (elapsed < 1800) {
				setPhase((prev) => (prev === "p3" ? prev : "p3"));
				rafRef.current = requestAnimationFrame(animate);
			} else {
				setCurrent(target);
				setNext(target === "nueva-cordoba" ? "cerro-rosas" : "nueva-cordoba");
				setPhase("idle");
				cleanup();
			}
		};
		rafRef.current = requestAnimationFrame(animate);
	};

	const currentData = LOCATIONS[current];
	const nextData = LOCATIONS[next];

	const outgoingStyle: React.CSSProperties =
		phase === "p1"
			? {
					transform: "translate3d(0,0,0) scale(0.85)",
					transition: "transform 600ms cubic-bezier(0.86,0,0.07,1)",
					willChange: "transform",
				}
			: phase === "p2" || phase === "p3"
				? {
						transform: "translate3d(0,-100%,0) scale(0.85)",
						transition: "transform 600ms cubic-bezier(0.86,0,0.07,1)",
						willChange: "transform",
					}
				: { transform: "translate3d(0,0,0) scale(1)" };

	const incomingStyle: React.CSSProperties =
		phase === "p1"
			? {
					transform: "translate3d(0,100%,0) scale(0.85)",
					willChange: "transform",
				}
			: phase === "p2"
				? {
						transform: "translate3d(0,0,0) scale(0.85)",
						transition: "transform 600ms cubic-bezier(0.86,0,0.07,1)",
						willChange: "transform",
					}
				: phase === "p3"
					? {
							transform: "translate3d(0,0,0) scale(1)",
							transition: "transform 600ms cubic-bezier(0.86,0,0.07,1)",
							willChange: "transform",
						}
					: { transform: "translate3d(0,100%,0) scale(0.85)" };

	const showIncoming = phase !== "idle";

	return (
		<div className="w-full max-w-5xl mx-auto my-10">
			<div className="relative w-full h-[480px] sm:h-[560px] overflow-hidden bg-[#09090b] border border-white/10 shadow-2xl rounded-none sm:rounded-sm">
				{/* Outgoing poster */}
				<div
					className="absolute inset-0 flex flex-col justify-end"
					style={outgoingStyle}
					aria-hidden={phase !== "idle" ? "true" : undefined}
				>
					<div className="absolute inset-0 z-0">
						<img
							src={currentData.image}
							alt={currentData.title}
							className="w-full h-full object-cover opacity-60"
						/>
						<div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/40 to-transparent" />
					</div>

					<div className="relative z-10 p-6 sm:p-10 text-left">
						<span className="inline-block bg-[#dc2626] text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5 mb-4">
							{currentData.subtitle}
						</span>
						<h3 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-none text-white mb-4">
							{currentData.title}
						</h3>
						<p className="text-[#a1a1aa] text-sm sm:text-base max-w-md font-medium mb-4 leading-relaxed">
							{currentData.description}
						</p>
						<p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#71717a]">
							{currentData.address} · Córdoba Capital
						</p>
					</div>
				</div>

				{/* Incoming poster */}
				{showIncoming && (
					<div
						className="absolute inset-0 flex flex-col justify-end z-20"
						style={incomingStyle}
						aria-hidden="true"
					>
						<div className="absolute inset-0 z-0">
							<img
								src={nextData.image}
								alt={nextData.title}
								className="w-full h-full object-cover opacity-60"
							/>
							<div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/40 to-transparent" />
						</div>
						<div className="relative z-10 p-6 sm:p-10 text-left">
							<span className="inline-block bg-[#dc2626] text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5 mb-4">
								{nextData.subtitle}
							</span>
							<h3 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight leading-none text-white mb-4">
								{nextData.title}
							</h3>
							<p className="text-[#a1a1aa] text-sm sm:text-base max-w-md font-medium mb-4 leading-relaxed">
								{nextData.description}
							</p>
							<p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#71717a]">
								{nextData.address} · Córdoba Capital
							</p>
						</div>
					</div>
				)}

				{/* Accessible control */}
				<div className="absolute bottom-6 sm:bottom-10 right-6 sm:right-10 z-30">
					<button
						type="button"
						onClick={trigger}
						disabled={phase !== "idle"}
						aria-label={
							phase === "idle"
								? current === "nueva-cordoba"
									? "Ver sede Cerro de las Rosas"
									: "Ver sede Nueva Córdoba"
								: "Transición en curso"
						}
						className="inline-flex items-center justify-center min-h-[52px] px-8 bg-white text-[#09090b] text-sm font-black uppercase tracking-tight shadow-xl hover:bg-[#e5e5e5] transition-colors disabled:opacity-60 disabled:pointer-events-none cursor-pointer"
					>
						{phase === "idle"
							? current === "nueva-cordoba"
								? "Siguiente Sede →"
								: "Sede Anterior ←"
							: "..."}
					</button>
				</div>
			</div>
		</div>
	);
};
