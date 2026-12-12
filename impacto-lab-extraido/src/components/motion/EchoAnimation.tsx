import { useCallback, useMemo, useState } from "react";

// ECHO — letter-level center-out rollover.
// Each character lives in a 1em clipping cell with a two-glyph vertical stack.
// Hover/focus/tap rolls the stack by -1em (from current position, CSS transitions
// interpolate from the live value so rapid reversals never jump).
// Delays: center letters first, edges last (30ms steps).
// Easing approximates the sampled source curve incl. its ~1.067 overshoot.

const OVERSHOOT_EASE = "cubic-bezier(0.86, 0, 0.07, 1.07)";
const CHAR_ITEMS = ["I", "M", "P", "A", "C", "T", "O"].map((char, idx) => ({
	id: `echo-char-${idx}`,
	char,
	idx,
}));

function delaysFor(text: string): number[] {
	const chars = text.replace(/\s/g, "").split("");
	const n = chars.length;
	const center = (n - 1) / 2;
	const dists = chars.map((_, i) => Math.abs(i - center));
	const minDist = Math.min(...dists);
	return chars.map((_, i) => Math.round(dists[i] - minDist) * 30);
}

export const EchoAnimation = () => {
	const TEXT = "IMPACTO";
	const delays = useMemo(() => delaysFor(TEXT), []);
	const [hovered, setHovered] = useState(false);
	const [toggled, setToggled] = useState(false);
	const isActive = hovered || toggled;

	const handleKeyDown = useCallback(
		(e: React.KeyboardEvent<HTMLButtonElement>) => {
			if (e.key === "Enter" || e.key === " ") {
				e.preventDefault();
				setToggled((v) => !v);
			}
		},
		[],
	);

	const handleMouseEnter = useCallback(() => setHovered(true), []);
	const handleMouseLeave = useCallback(() => setHovered(false), []);

	return (
		<div className="relative w-full overflow-hidden bg-[#09090b] py-20 sm:py-24">
			<div
				className="absolute inset-0 flex items-center justify-center pointer-events-none"
				aria-hidden="true"
			>
				<div className="w-72 h-72 sm:w-[520px] sm:h-[520px] rounded-full bg-[#dc2626]/10 blur-[90px]" />
			</div>

			<div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
				<span className="text-xs uppercase tracking-widest text-[#a1a1aa] font-semibold">
					Echo® — Entrenamiento guiado
				</span>

				<div className="mt-6 flex items-center justify-center pointer-events-none">
					<button
						type="button"
						aria-expanded={isActive}
						aria-label={
							isActive
								? "IMPACTO activado, tocar para desactivar"
								: "IMPACTO, tocar para activar"
						}
						onClick={() => setToggled((v) => !v)}
						onKeyDown={handleKeyDown}
						onMouseEnter={handleMouseEnter}
						onMouseLeave={handleMouseLeave}
						className="inline-flex items-center gap-[0.06em] cursor-pointer rounded-lg px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626] focus-visible:ring-offset-4 focus-visible:ring-offset-[#09090b]"
					>
						<span className="inline-flex items-baseline" aria-hidden="true">
							{CHAR_ITEMS.map(({ id, char, idx }) => {
								const delay = delays[idx] ?? 0;
								return (
									<span
										key={id}
										className="relative inline-block overflow-hidden"
										style={{
											height: "1em",
											lineHeight: 1,
											fontSize: "clamp(2.75rem, 9vw, 6rem)",
										}}
									>
										<span
											className="flex flex-col will-change-transform"
											style={{
												transform: isActive
													? "translateY(-50%)"
													: "translateY(0)",
												transition: `transform 700ms ${OVERSHOOT_EASE} ${delay}ms`,
											}}
										>
											<span
												className="block font-black uppercase text-white leading-none select-none"
												style={{ height: "1em", lineHeight: 1 }}
											>
												{char}
											</span>
											<span
												className="block font-black uppercase leading-none select-none"
												style={{
													height: "1em",
													lineHeight: 1,
													color: isActive ? "#dc2626" : "#ffffff",
													transition: `color 300ms ease ${delay}ms`,
												}}
											>
												{char}
											</span>
										</span>
									</span>
								);
							})}
						</span>
						<span
							className="ml-3 inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#dc2626] text-white text-lg sm:text-xl font-bold shrink-0"
							aria-hidden="true"
						>
							→
						</span>
					</button>
				</div>

				<p className="mt-6 text-[#a1a1aa] text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
					Entrenamiento independiente y guiado. Sin humo: técnica, fuerza y
					constancia.
				</p>
				<div
					className="mx-auto mt-10 h-px w-24 bg-gradient-to-r from-transparent via-[#dc2626]/60 to-transparent"
					aria-hidden="true"
				/>
			</div>
		</div>
	);
};
