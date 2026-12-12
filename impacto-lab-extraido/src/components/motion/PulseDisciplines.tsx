import {
	type CSSProperties,
	type KeyboardEvent,
	type PointerEvent,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";

type DisciplineId = "boxeo" | "fuerza" | "acondicionamiento" | "open-gym";

interface DisciplineItem {
	id: DisciplineId;
	title: string;
	badge: string;
	headline: string;
	description: string;
	focus: string[];
	home: { x: number; y: number };
	radiusRef: number;
	kind: "photo" | "ticket" | "play" | "wave";
	image: string;
}

const DISCIPLINES: DisciplineItem[] = [
	{
		id: "boxeo",
		title: "Boxeo Técnico",
		badge: "Fase 01",
		headline: "Técnica, pegada y reflejos de ring",
		description:
			"Aprendé los fundamentos biomecánicos del golpeo: jab, cross, ganchos y combinaciones dinámicas. Trabajo de pies, defensa activa y sparring controlado para todos los niveles.",
		focus: [
			"Técnica de puños y traslación",
			"Trabajo en bolsa y manoplas",
			"Sparring técnico y defensa",
		],
		home: { x: 510, y: 340 },
		radiusRef: 110,
		kind: "photo",
		image: "/media/prog-boxeo.jpg",
	},
	{
		id: "fuerza",
		title: "Fuerza Funcional",
		badge: "Fase 02",
		headline: "Potencia real con barras y cargas libres",
		description:
			"Entrenamiento de fuerza programado con pesas rusas, barras olímpicas y movimientos compuestos para construir masa magra, estabilidad articular y potencia de impacto.",
		focus: [
			"Levantamientos principales",
			"Potencia y cadenas cinéticas",
			"Prevención de lesiones",
		],
		home: { x: 185, y: 310 },
		radiusRef: 80,
		kind: "photo",
		image: "/media/prog-fuerza.jpg",
	},
	{
		id: "acondicionamiento",
		title: "Acondicionamiento",
		badge: "Fase 03",
		headline: "Capacidad pulmonar y resistencia de alto rendimiento",
		description:
			"Circuitos metabólicos de alta densidad que combinan intervalos aeróbicos y anaeróbicos diseñados para mantener el ritmo cardíaco en la zona óptima de rendimiento.",
		focus: [
			"Intervalos de alta intensidad",
			"Resistencia aeróbica y anaeróbica",
			"Movilidad y agilidad",
		],
		home: { x: 790, y: 210 },
		radiusRef: 59,
		kind: "photo",
		image: "/media/prog-acond.jpg",
	},
	{
		id: "open-gym",
		title: "Open Gym",
		badge: "Fase 04",
		headline: "Tu propio ritmo con soporte de entrenadores",
		description:
			"Acceso irrestricto a nuestras instalaciones, bolsas de boxeo, rack de sentadillas y zona de acondicionamiento con coaches disponibles para corregir tu técnica.",
		focus: [
			"Horarios amplios y flexibles",
			"Equipamiento profesional completo",
			"Coaching continuo",
		],
		home: { x: 750, y: 465 },
		radiusRef: 67,
		kind: "wave",
		image: "/media/prog-opengym.jpg",
	},
];

interface WidgetState {
	offsetX: number;
	offsetY: number;
	velX: number;
	velY: number;
}

interface PulseDisciplinesProps {
	whatsappProgramUrl?: (prog: string) => string;
}

export const PulseDisciplines = ({
	whatsappProgramUrl,
}: PulseDisciplinesProps) => {
	const [activeId, setActiveId] = useState<DisciplineId>("boxeo");
	const activeDiscipline =
		DISCIPLINES.find((d) => d.id === activeId) || DISCIPLINES[0];

	const sceneRef = useRef<HTMLFieldSetElement>(null);
	const [reducedMotion, setReducedMotion] = useState(
		() =>
			typeof window !== "undefined" &&
			window.matchMedia("(prefers-reduced-motion: reduce)").matches,
	);
	const [isPaused] = useState(false);
	const [, setSelectedIndex] = useState(0);

	const widgetsRef = useRef<Record<DisciplineId, WidgetState>>({
		boxeo: { offsetX: 0, offsetY: 0, velX: 0, velY: 0 },
		fuerza: { offsetX: 0, offsetY: 0, velX: 0, velY: 0 },
		acondicionamiento: { offsetX: 0, offsetY: 0, velX: 0, velY: 0 },
		"open-gym": { offsetX: 0, offsetY: 0, velX: 0, velY: 0 },
	});
	const rafRef = useRef<number | null>(null);
	const lastTimeRef = useRef<number>(0);
	const pointerHistoryRef = useRef<{ x: number; y: number; t: number } | null>(
		null,
	);
	const runningRef = useRef(false);
	const [, setRenderTick] = useState(0);

	useEffect(() => {
		const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
		const onChange = () => setReducedMotion(mq.matches);
		mq.addEventListener("change", onChange);
		return () => mq.removeEventListener("change", onChange);
	}, []);

	const getHomes = useCallback(() => {
		const el = sceneRef.current;
		if (!el) return DISCIPLINES.map((d) => ({ ...d.home, id: d.id }));
		const w = el.clientWidth;
		const h = el.clientHeight;
		const portrait = h > w;
		return DISCIPLINES.map((d) => {
			if (portrait) {
				const alt: Record<DisciplineId, { x: number; y: number }> = {
					boxeo: { x: 530, y: 330 },
					fuerza: { x: 205, y: 230 },
					acondicionamiento: { x: 795, y: 210 },
					"open-gym": { x: 720, y: 495 },
				};
				const a = alt[d.id];
				return { id: d.id, x: (a.x / 1000) * w, y: (a.y / 650) * h };
			}
			return { id: d.id, x: (d.home.x / 1000) * w, y: (d.home.y / 650) * h };
		});
	}, []);

	const getScale = useCallback(() => {
		const el = sceneRef.current;
		if (!el) return 1;
		const w = el.clientWidth;
		const h = el.clientHeight;
		const portrait = h > w;
		const base = Math.min(w / 1000, h / 650);
		return portrait ? base * 1.35 : base;
	}, []);

	const stopLoop = useCallback(() => {
		if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
		rafRef.current = null;
		runningRef.current = false;
	}, []);

	const stepPhysics = useCallback(
		(dtMs: number) => {
			const dt = Math.min(dtMs / 1000, 1 / 30);
			if (dt <= 0) return;
			const widgets = widgetsRef.current;
			let needsRender = false;

			(Object.keys(widgets) as DisciplineId[]).forEach((id) => {
				const w = widgets[id];
				w.velX += (-120 * w.offsetX - 14 * w.velX) * dt;
				w.velY += (-120 * w.offsetY - 14 * w.velY) * dt;
				w.offsetX += w.velX * dt;
				w.offsetY += w.velY * dt;

				const mag = Math.hypot(w.offsetX, w.offsetY);
				if (mag > 96) {
					const s = (96 / mag) * (1 - Number.EPSILON);
					w.offsetX *= s;
					w.offsetY *= s;
					w.velX *= s;
					w.velY *= s;
				}
				if (
					Math.abs(w.offsetX) > 0.1 ||
					Math.abs(w.offsetY) > 0.1 ||
					Math.abs(w.velX) > 0.1 ||
					Math.abs(w.velY) > 0.1
				) {
					needsRender = true;
				}
			});

			if (needsRender && !isPaused && !reducedMotion) {
				setRenderTick((t) => t + 1);
			} else {
				stopLoop();
			}
		},
		[isPaused, reducedMotion, stopLoop],
	);

	const onTick = useCallback(
		(time: number) => {
			if (!lastTimeRef.current) lastTimeRef.current = time;
			const dt = time - lastTimeRef.current;
			lastTimeRef.current = time;
			stepPhysics(dt);
			if (runningRef.current) {
				rafRef.current = requestAnimationFrame(onTick);
			}
		},
		[stepPhysics],
	);

	const startLoop = useCallback(() => {
		if (runningRef.current || reducedMotion || isPaused) return;
		runningRef.current = true;
		lastTimeRef.current = performance.now();
		rafRef.current = requestAnimationFrame(onTick);
	}, [reducedMotion, isPaused, onTick]);

	useEffect(() => {
		if (reducedMotion || isPaused) {
			stopLoop();
		} else {
			startLoop();
		}
		return () => stopLoop();
	}, [reducedMotion, isPaused, startLoop, stopLoop]);

	const applyImpulse = useCallback(
		(x: number, y: number, vx: number, vy: number) => {
			const homes = getHomes();
			const scale = getScale();
			const widgets = widgetsRef.current;

			DISCIPLINES.forEach((d) => {
				const home = homes.find((h) => h.id === d.id);
				if (!home) return;
				const dx = x - home.x;
				const dy = y - home.y;
				const dist = Math.hypot(dx, dy);
				const radius = d.radiusRef * scale * 1.5;

				if (dist < radius) {
					const factor = Math.max(0, 1 - dist / radius);
					const w = widgets[d.id];
					w.velX += (vx * 0.4 + (dx / (dist || 1)) * factor * 180) * factor;
					w.velY += (vy * 0.4 + (dy / (dist || 1)) * factor * 180) * factor;
				}
			});
			startLoop();
		},
		[getHomes, getScale, startLoop],
	);

	const handlePointerMove = (e: PointerEvent<HTMLFieldSetElement>) => {
		const el = sceneRef.current;
		if (!el) return;
		const rect = el.getBoundingClientRect();
		const x = e.clientX - rect.left;
		const y = e.clientY - rect.top;
		const now = performance.now();

		const prev = pointerHistoryRef.current;
		if (prev) {
			const dt = Math.max(1, now - prev.t);
			const vx = ((x - prev.x) / dt) * 1000;
			const vy = ((y - prev.y) / dt) * 1000;
			if (Math.hypot(vx, vy) > 150) {
				applyImpulse(x, y, vx * 0.15, vy * 0.15);
			}
		}
		pointerHistoryRef.current = { x, y, t: now };
	};

	const handlePointerDown = (e: PointerEvent<HTMLFieldSetElement>) => {
		const el = sceneRef.current;
		if (!el) return;
		const rect = el.getBoundingClientRect();
		const x = e.clientX - rect.left;
		const y = e.clientY - rect.top;
		applyImpulse(x, y, 0, 0);
	};

	const handlePointerEnd = () => {
		pointerHistoryRef.current = null;
	};

	const handleKeyDown = (e: KeyboardEvent<HTMLFieldSetElement>) => {
		if (e.key === "ArrowRight" || e.key === "ArrowDown") {
			e.preventDefault();
			setSelectedIndex((prev) => (prev + 1) % DISCIPLINES.length);
		} else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
			e.preventDefault();
			setSelectedIndex(
				(prev) => (prev - 1 + DISCIPLINES.length) % DISCIPLINES.length,
			);
		}
	};

	const widgetStyle = (d: DisciplineItem) => {
		const homes = getHomes();
		const home = homes.find((h) => h.id === d.id) || d.home;
		const w = widgetsRef.current[d.id];
		const scale = getScale();
		const r = d.radiusRef * scale;
		return {
			left: home.x + w.offsetX,
			top: home.y + w.offsetY,
			r,
		};
	};

	return (
		<div className="w-full">
			<div className="flex flex-wrap gap-2 mb-6">
				{DISCIPLINES.map((d, idx) => (
					<button
						key={d.id}
						type="button"
						onClick={() => {
							setSelectedIndex(idx);
							setActiveId(d.id);
						}}
						className={`px-4 py-2 text-xs font-black uppercase tracking-wider border transition-colors ${
							activeId === d.id
								? "bg-[#dc2626] border-[#dc2626] text-white"
								: "bg-[#18181b] border-white/10 text-[#a1a1aa] hover:text-white hover:border-white/30"
						}`}
					>
						{d.title}
					</button>
				))}
			</div>

			<fieldset
				ref={sceneRef}
				onPointerMove={handlePointerMove}
				onPointerDown={handlePointerDown}
				onPointerUp={handlePointerEnd}
				onPointerCancel={handlePointerEnd}
				onKeyDown={handleKeyDown}
				className="relative w-full h-[420px] sm:h-[480px] border border-white/10 bg-[#09090b] overflow-hidden select-none focus-visible:outline-none"
				style={{ touchAction: "none" }}
			>
				{DISCIPLINES.map((d) => {
					const { r } = widgetStyle(d);
					const st = widgetStyle(d);
					const transformStyle: CSSProperties = {
						left: 0,
						top: 0,
						width: d.kind === "photo" ? r * 3.1 : r * 2,
						height: d.kind === "photo" ? r * 3.1 : r * 2,
						transform: `translate3d(${st.left}px, ${st.top}px, 0) translate(-50%,-50%)`,
						zIndex: d.kind === "photo" ? 2 : 1,
					};
					return (
						<div
							key={d.id}
							className="absolute pointer-events-none will-change-transform"
							style={transformStyle}
						>
							{d.kind === "photo" ? (
								<div className="w-full h-full rounded-sm overflow-hidden border border-white/20 shadow-2xl bg-[#18181b] relative">
									<img
										alt={d.title}
										src={d.image}
										className="w-full h-full object-cover opacity-80"
									/>
								</div>
							) : (
								<div className="w-full h-full rounded-sm bg-[#18181b] border border-white/10 flex items-center justify-center font-black uppercase text-[#dc2626]">
									{d.title.slice(0, 3)}
								</div>
							)}
						</div>
					);
				})}
			</fieldset>

			<div className="mt-6 bg-[#18181b] border border-white/10 p-6">
				<h3 className="text-xl font-black uppercase tracking-tight text-white mb-2">
					{activeDiscipline.title}
				</h3>
				<p className="text-[#a1a1aa] text-sm leading-relaxed mb-4">
					{activeDiscipline.description}
				</p>
				{whatsappProgramUrl && (
					<a
						href={whatsappProgramUrl(activeDiscipline.title)}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center min-h-[44px] px-6 bg-[#dc2626] text-white text-xs font-bold uppercase tracking-wide hover:opacity-90"
					>
						Consultar Plan →
					</a>
				)}
			</div>
		</div>
	);
};
