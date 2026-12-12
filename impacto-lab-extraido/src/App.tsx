import { useState } from "react";
import { EchoAnimation } from "./components/motion/EchoAnimation";
import { PulseDisciplines } from "./components/motion/PulseDisciplines";
import { SedesShiftPoster } from "./components/motion/SedesShiftPoster";
import { TempoScrollBanner } from "./components/motion/TempoScrollBanner";

// ==========================================
// CONSTANTES DE CONTACTO — datos reales del club
// ==========================================
const WHATSAPP_NUMBER = "5493512345678";
const CONTACT_EMAIL = "hola@impactolab.com.ar";

function whatsappLink(message: string) {
	return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function App() {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const handleNavClick = () => setMobileMenuOpen(false);
	const whatsappUrl = whatsappLink(
		"¡Hola! Quiero reservar mi clase de prueba en IMPACTO LAB.",
	);
	const whatsappProgramUrl = (prog: string) =>
		whatsappLink(
			`¡Hola! Me interesa el programa ${prog} en IMPACTO LAB. ¿Me pasás info?`,
		);
	const whatsappSedeUrl = (sede: string) =>
		whatsappLink(
			`¡Hola! Quiero consultar sobre la sede ${sede} de IMPACTO LAB.`,
		);
	const whatsappPlanUrl = (plan: string) =>
		whatsappLink(`¡Hola! Quiero contratar el ${plan} en IMPACTO LAB.`);

	return (
		<div className="min-h-screen w-full bg-[#09090b] text-white overflow-x-clip relative">
			{/* Navbar fija */}
			<nav
				className="fixed top-0 left-0 right-0 z-50 bg-[#09090b]/90 backdrop-blur-md border-b border-white/10"
				aria-label="Navegación principal"
			>
				<div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between">
					<a
						href="#inicio"
						className="font-sans font-extrabold tracking-tight text-[18px] sm:text-xl lg:text-2xl text-white uppercase"
					>
						IMPACTO LAB
					</a>
					<div className="hidden md:flex items-center gap-6 text-[13px] sm:text-sm font-medium uppercase tracking-wide text-[#a1a1aa]">
						<a
							href="#metodo"
							className="hover:text-[#dc2626] transition-colors py-2"
						>
							Metodo
						</a>
						<a
							href="#programas"
							className="hover:text-[#dc2626] transition-colors py-2"
						>
							Programas
						</a>
						<a
							href="#sedes"
							className="hover:text-[#dc2626] transition-colors py-2"
						>
							Sedes
						</a>
						<a
							href="#horarios"
							className="hover:text-[#dc2626] transition-colors py-2"
						>
							Horarios
						</a>
						<a
							href="#planes"
							className="hover:text-[#dc2626] transition-colors py-2"
						>
							Planes
						</a>
					</div>
					<div className="hidden md:flex items-center">
						<a
							href={whatsappUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center min-h-[44px] px-5 bg-[#dc2626] text-white text-[13px] font-bold uppercase tracking-wide hover:opacity-90 transition-opacity shadow-lg shadow-[#dc2626]/25"
						>
							Clase de Prueba
						</a>
					</div>
					<button
						type="button"
						onClick={() => setMobileMenuOpen((v) => !v)}
						aria-expanded={mobileMenuOpen}
						aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
						className="md:hidden min-w-[44px] min-h-[44px] flex flex-col gap-1.5 justify-center items-center text-white p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]"
					>
						<span
							className={`w-6 h-0.5 bg-white transition-transform duration-300 ${mobileMenuOpen ? "translate-y-2 rotate-45" : ""}`}
						/>
						<span
							className={`w-6 h-0.5 bg-white transition-opacity duration-300 ${mobileMenuOpen ? "opacity-0" : ""}`}
						/>
						<span
							className={`w-6 h-0.5 bg-white transition-transform duration-300 ${mobileMenuOpen ? "-translate-y-2 -rotate-45" : ""}`}
						/>
					</button>
				</div>
			</nav>

			{/* Menú móvil */}
			{mobileMenuOpen && (
				<div className="md:hidden fixed inset-0 z-40 bg-[#09090b]/95 backdrop-blur flex flex-col items-center justify-center gap-2 px-6 pt-16">
					<button
						type="button"
						onClick={() => {
							handleNavClick();
							document
								.getElementById("inicio")
								?.scrollIntoView({ behavior: "smooth" });
						}}
						className="font-sans font-extrabold text-[24px] uppercase tracking-tight"
					>
						IMPACTO LAB
					</button>
					{[
						["#metodo", "Método"],
						["#programas", "Programas"],
						["#sedes", "Sedes"],
						["#horarios", "Horarios"],
						["#planes", "Planes"],
					].map(([href, label]) => (
						<a
							key={href}
							href={href}
							onClick={handleNavClick}
							className="text-[18px] text-white/90 hover:text-[#dc2626] transition-colors py-4 min-h-[44px] inline-flex items-center uppercase tracking-wide"
						>
							{label}
						</a>
					))}
					<a
						href={whatsappUrl}
						target="_blank"
						rel="noopener noreferrer"
						onClick={handleNavClick}
						className="mt-6 inline-flex items-center min-h-[50px] w-full max-w-xs bg-[#dc2626] text-white font-bold text-[15px] uppercase tracking-wide justify-center"
					>
						Clase de Prueba en WhatsApp
					</a>
				</div>
			)}

			{/* Botón flotante WhatsApp */}
			<a
				href={whatsappUrl}
				target="_blank"
				rel="noopener noreferrer"
				className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 w-14 h-14 bg-[#10b981] hover:bg-[#059669] text-white flex items-center justify-center shadow-2xl transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
			>
				<span className="sr-only">Contactar por WhatsApp</span>
				<svg
					className="w-7 h-7 fill-current"
					viewBox="0 0 24 24"
					aria-hidden="true"
				>
					<path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.124-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
				</svg>
			</a>

			{/* HERO ASIMÉTRICO CON VIDEO */}
			<section
				id="inicio"
				className="relative min-h-[100svh] flex items-center px-4 sm:px-6 pt-28 pb-16 sm:pb-20 overflow-hidden"
			>
				{/* Video acolchado como fallback fino */}
				<div className="absolute inset-0 z-0 bg-[#09090b] overflow-hidden">
					<img
						src="/media/prog-boxeo.jpg"
						alt="Boxeo en training"
						className="w-full h-full object-cover opacity-40"
					/>
					<div className="absolute inset-0 bg-gradient-to-r from-[#09090b] via-[#09090b]/75 to-transparent" />
				</div>

				{/* Bloque principal a la izquierda */}
				<div className="relative z-10 w-full max-w-[1440px] mx-auto">
					{/* Badge con punto rojo pulsante */}
					<div className="max-w-md mb-6">
						<div className="flex items-center gap-2">
							<div className="relative">
								<span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#a1a1aa]">
									CÁDENA HORARIA
								</span>
							</div>
							<div className="w-1.5 h-1.5 rounded-full bg-[#dc2626] animate-pulse" />
							<span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#a1a1aa]">
								CÓRDOBA CAPITAL · NUEVA CÓRDOBA & CERRO DE LAS ROSAS
							</span>
						</div>
					</div>

					{/* Titular gigante */}
					<div className="space-y-2 max-w-2xl">
						<h1 className="text-[32px] sm:text-[40px] md:text-[48px] lg:text-[5.5rem] font-black uppercase tracking-tight leading-[0.92] text-white break-words">
							ENTRENÁ
						</h1>
						<h1 className="text-[32px] sm:text-[40px] md:text-[48px] lg:text-[5.5rem] font-black uppercase tracking-tight leading-[0.92] text-white break-words">
							SIN EXCUSAS.
						</h1>
						<h1 className="text-[32px] sm:text-[40px] md:text-[48px] lg:text-[5.5rem] font-black uppercase tracking-tight leading-[0.92] text-[#dc2626] break-words">
							IMPACTO REAL.
						</h1>
					</div>

					{/* Bajada */}
					<p className="mt-6 text-base sm:text-lg text-[#a1a1aa] max-w-xl leading-relaxed">
						Boxeo técnico, fuerza funcional y acondicionamiento de alta
						intensidad. Dos sedes equipadas para rendir al límite desde el
						primer round.
					</p>

					{/* Botones */}
					<div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md">
						<a
							href={whatsappUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center justify-center min-h-[52px] w-full sm:w-auto bg-[#dc2626] text-white px-8 py-4 font-black uppercase tracking-tight leading-none hover:opacity-90 transition-opacity text-[16px] sm:text-[15px]"
						>
							Reservá tu Clase de Prueba →
						</a>
						<a
							href="#programas"
							className="inline-flex items-center justify-center min-h-[52px] w-full sm:w-auto bg-white text-[#09090b] px-8 py-4 font-black uppercase tracking-tight leading-none hover:bg-[#e5e5e5] transition-colors text-[16px] sm:text-[15px]"
						>
							Explorar Programas
						</a>
					</div>

					{/* Equipamiento del club */}
					<div className="mt-12 pt-8 border-t border-white/10 max-w-md">
						<p className="text-[10px] uppercase tracking-[0.18em] text-[#71717a] mb-4">
							CLUB EQUIPADO CON
						</p>
						<div className="flex items-center gap-6 text-sm font-bold uppercase tracking-wide">
							<span className="flex items-center gap-1.5">
								<span className="w-1 h-4 bg-[#dc2626] rounded-sm" />
								RING & SACOS PESADOS
							</span>
							<span className="flex items-center gap-1.5">
								<span className="w-1 h-4 bg-[#dc2626] rounded-sm" />
								RACKS OLÍMPICOS
							</span>
							<span className="flex items-center gap-1.5">
								<span className="w-1 h-4 bg-[#dc2626] rounded-sm" />
								COACHING EN PISTA
							</span>
						</div>
					</div>
				</div>
			</section>

			{/* MÉTODO */}
			<section id="metodo" className="py-16 sm:py-20 border-t border-white/5">
				<div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
					<div className="text-center max-w-2xl mx-auto mb-12">
						<p className="text-[10px] uppercase tracking-[0.18em] text-[#a1a1aa] font-bold mb-2">
							EL MÉTODO
						</p>
						<h2 className="text-[24px] sm:text-[28px] lg:text-[36px] font-black uppercase tracking-tight leading-[1.05]">
							Entrenamiento con sistema, no con suerte
						</h2>
						<p className="mt-3 text-base sm:text-lg text-[#a1a1aa] leading-relaxed">
							Tres pilares probados para llevar tu condición física al siguiente
							nivel, en cualquiera de las dos sedes.
						</p>
					</div>

					{/* Tarjetas del método */}
					<div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
						{[
							{
								n: "01",
								title: "Fuerza + Boxeo",
								text: "Combinamos fuerza funcional con técnica de boxeo para desarrollar cuerpo y mente: potencia, resistencia y coordinación en sesiones dinámicas.",
							},
							{
								n: "02",
								title: "Coaching Real",
								text: "Entrenadores con experiencia que te acompañan en cada etapa. Planes adaptados a tu nivel actual, sin recetas genéricas ni rutinas vacías.",
							},
							{
								n: "03",
								title: "2 Sedes",
								text: "Nueva Córdoba (Av. Victoria Ocampo 1450) y Cerro de las Rosas (Av. Del Libertador 4900). Un mismo pase, dos espacios completos.",
							},
						].map((c) => (
							<article
								key={c.n}
								className="sport-card p-6 border-white/10 relative group hover:border-[#dc2626]/50 transition-colors"
							>
								<span className="absolute top-0 left-0 w-full h-1 bg-[#dc2626] opacity-0 group-hover:opacity-100 transition-opacity" />
								<div className="relative z-10">
									<span className="inline-block text-[72px] font-black text-white/[0.04] leading-none select-none -mb-4 -ml-2">
										{c.n}
									</span>
									<span className="text-xs font-bold text-[#dc2626] uppercase tracking-widest inline-block mb-2">
										STEP {c.n}
									</span>
									<h3 className="text-xl font-bold text-white uppercase tracking-tight mb-2">
										{c.title}
									</h3>
									<p className="text-sm text-[#a1a1aa] leading-relaxed">
										{c.text}
									</p>
								</div>
							</article>
						))}
					</div>

					{/* Cómo empezar en 3 pasos */}
					<div className="mt-12 sport-card border-t border-white/10 p-6 sm:p-10">
						<h3 className="text-base sm:text-lg lg:text-xl font-black uppercase tracking-tight mb-8 text-center">
							Cómo empezar en 3 pasos
						</h3>
						<ol className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
							{[
								{
									num: 1,
									title: "Elegí tu sede",
									text: "Nueva Córdoba o Cerro de las Rosas, la que te quede más cerca.",
								},
								{
									num: 2,
									title: "Clase de prueba",
									text: "Reservá por WhatsApp y vení a entrenar una clase sin costo.",
								},
								{
									num: 3,
									title: "Elegí tu plan",
									text: "Mensual, trimestral o anual. Acceso a ambas sedes desde el primer día.",
								},
							].map((step, _idx) => (
								<li key={step.num} className="flex gap-4">
									<span className="shrink-0 w-12 h-12 flex items-center justify-center bg-[#dc2626] text-white font-black text-lg uppercase">
										{step.num}
									</span>
									<div>
										<p className="font-bold text-[15px] uppercase tracking-wide text-white mb-1">
											{step.title}
										</p>
										<p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed">
											{step.text}
										</p>
									</div>
								</li>
							))}
						</ol>
					</div>
				</div>
			</section>

			{/* TEMPO — scroll banner */}
			<TempoScrollBanner />

			{/* ECHO — animated text */}
			<EchoAnimation />

			{/* PROGRAMAS */}
			<section
				id="programas"
				className="py-16 sm:py-20 bg-[#18181b]/30 border-t border-white/5"
			>
				<div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
					<div className="text-center max-w-2xl mx-auto mb-10">
						<p className="text-[10px] uppercase tracking-[0.18em] text-[#a1a1aa] font-bold mb-2">
							PROGRAMAS
						</p>
						<h2 className="text-[24px] sm:text-[28px] lg:text-[36px] font-black uppercase tracking-tight leading-[0.92]">
							Elegí cómo querés entrenar
						</h2>
						<p className="mt-3 text-base sm:text-lg text-[#a1a1aa] leading-relaxed">
							Tocá una disciplina, mové el puntero para sentir el pulso de la
							escena y consultá por WhatsApp con el mensaje ya armado.
						</p>
					</div>
					<PulseDisciplines whatsappProgramUrl={whatsappProgramUrl} />
				</div>
			</section>

			{/* SEDES */}
			<section id="sedes" className="py-16 sm:py-20 border-t border-white/5">
				<div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 text-center">
					<p className="text-[10px] uppercase tracking-[0.18em] text-[#a1a1aa] font-bold mb-2">
						SEDES
					</p>
					<h2 className="text-[24px] sm:text-[28px] lg:text-[36px] font-black uppercase tracking-tight leading-[0.92]">
						Dos sedes, un mismo pase
					</h2>
					<p className="mt-3 text-base sm:text-lg text-[#a1a1aa] max-w-xl mx-auto mb-10 leading-relaxed">
						Elegí la sede más cercana a vos o entrená en ambas con tu mismo
						pase.
					</p>

					<SedesShiftPoster />

					<div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 max-w-4xl mx-auto mt-10 text-left">
						<article className="sport-card p-6 border-white/10 relative group hover:border-[#dc2626]/50 transition-colors">
							<span className="absolute top-0 left-0 w-full h-1 bg-[#dc2626] opacity-0 group-hover:opacity-100 transition-opacity" />
							<h3 className="text-xl font-black uppercase tracking-tight text-white mb-1">
								NUEVA CÓRDOBA
							</h3>
							<p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#dc2626] mb-2">
								SEDE 01 · BOXEO & FUERZA
							</p>
							<p className="text-sm text-[#a1a1aa] mb-4 leading-relaxed">
								Av. Victoria Ocampo 1450, Córdoba Capital. Zona de boxeo, bolsas
								y fuerza libre.
							</p>
							<div className="flex gap-1">
								<span className="flex-1 h-1 bg-[#dc2626]"></span>
								<span className="w-1 h-1 bg-white/30"></span>
								<span className="w-1 h-1 bg-white/30"></span>
							</div>
							<a
								href={whatsappSedeUrl("Nueva Córdoba")}
								target="_blank"
								rel="noopener noreferrer"
								className="mt-4 inline-flex items-center min-h-[44px] px-5 bg-[#dc2626] text-white text-xs font-bold uppercase tracking-wide hover:opacity-90 transition-opacity block text-center"
							>
								Contactar Sede
							</a>
						</article>
						<article className="sport-card p-6 border-white/10 relative group hover:border-[#dc2626]/50 transition-colors">
							<span className="absolute top-0 left-0 w-full h-1 bg-[#dc2626] opacity-0 group-hover:opacity-100 transition-opacity" />
							<h3 className="text-xl font-black uppercase tracking-tight text-white mb-1">
								CERRO DE LAS ROSAS
							</h3>
							<p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#dc2626] mb-2">
								SEDE 02 · ACONDICIONAMIENTO
							</p>
							<p className="text-sm text-[#a1a1aa] mb-4 leading-relaxed">
								Av. Del Libertador 4900, Córdoba Capital. Acondicionamiento
								avanzado y recuperación.
							</p>
							<div className="flex gap-1">
								<span className="w-1 h-1 bg-white/30"></span>
								<span className="flex-1 h-1 bg-[#dc2626]"></span>
								<span className="w-1 h-1 bg-white/30"></span>
							</div>
							<a
								href={whatsappSedeUrl("Cerro de las Rosas")}
								target="_blank"
								rel="noopener noreferrer"
								className="mt-4 inline-flex items-center min-h-[44px] px-5 bg-[#dc2626] text-white text-xs font-bold uppercase tracking-wide hover:opacity-90 transition-opacity block text-center"
							>
								Contactar Sede
							</a>
						</article>
					</div>
				</div>
			</section>

			{/* HORARIOS */}
			<section
				id="horarios"
				className="py-16 sm:py-20 bg-[#18181b]/30 border-t border-white/5"
			>
				<div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
					<div className="max-w-2xl mx-auto text-center mb-10">
						<p className="text-[10px] uppercase tracking-[0.18em] text-[#a1a1aa] font-bold mb-2">
							HORARIOS
						</p>
						<h2 className="text-[24px] sm:text-[28px] lg:text-[36px] font-black uppercase tracking-tight leading-[0.92]">
							Horarios de Clases
						</h2>
					</div>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 max-w-6xl mx-auto">
						<div className="sport-card p-6 border-white/10 flex flex-col h-full">
							<h3 className="text-[15px] font-black uppercase tracking-widest text-[#dc2626] mb-4">
								LUNES A VIERNES
							</h3>
							<ul className="space-y-3 text-sm text-[#a1a1aa]">
								<li className="flex justify-between items-center border-b border-white/5 pb-3 gap-3 min-h-[44px]">
									<span className="font-medium uppercase tracking-wide whitespace-nowrap">
										Boxeo Técnico
									</span>
									<span className="tabular-nums text-white font-medium whitespace-nowrap">
										7:00 - 18:00
									</span>
								</li>
								<li className="flex justify-between items-center border-b border-white/5 pb-3 gap-3 min-h-[44px]">
									<span className="font-medium uppercase tracking-wide whitespace-nowrap">
										Fuerza & Cond.
									</span>
									<span className="tabular-nums text-white font-medium whitespace-nowrap">
										9:00 - 17:00
									</span>
								</li>
								<li className="flex justify-between items-center gap-3 min-h-[44px]">
									<span className="font-medium uppercase tracking-wide whitespace-nowrap">
										Open Gym
									</span>
									<span className="tabular-nums text-white font-medium whitespace-nowrap">
										10:00 - 20:00
									</span>
								</li>
							</ul>
						</div>
						<div className="sport-card p-6 border-white/10 flex flex-col h-full">
							<h3 className="text-[15px] font-black uppercase tracking-widest text-[#dc2626] mb-4">
								SÁBADOS
							</h3>
							<ul className="space-y-3 text-sm text-[#a1a1aa]">
								<li className="flex justify-between items-center border-b border-white/5 pb-3 gap-3 min-h-[44px]">
									<span className="font-medium uppercase tracking-wide whitespace-nowrap">
										Boxeo
									</span>
									<span className="tabular-nums text-white font-medium whitespace-nowrap">
										10:00
									</span>
								</li>
								<li className="flex justify-between items-center border-b border-white/5 pb-3 gap-3 min-h-[44px]">
									<span className="font-medium uppercase tracking-wide whitespace-nowrap">
										Fuerza
									</span>
									<span className="tabular-nums text-white font-medium whitespace-nowrap">
										9:00
									</span>
								</li>
								<li className="flex justify-between items-center gap-3 min-h-[44px]">
									<span className="font-medium uppercase tracking-wide whitespace-nowrap">
										Open Gym
									</span>
									<span className="tabular-nums text-white font-medium whitespace-nowrap">
										10:00 - 18:00
									</span>
								</li>
							</ul>
						</div>
						<div className="sport-card p-6 border-white/10 flex flex-col h-full">
							<h3 className="text-[15px] font-black uppercase tracking-widest text-[#dc2626] mb-4">
								DOMINGOS
							</h3>
							<ul className="space-y-3 text-sm text-[#a1a1aa]">
								<li className="flex justify-between items-center gap-3 min-h-[44px]">
									<span className="font-medium uppercase tracking-wide whitespace-nowrap">
										Open Gym
									</span>
									<span className="tabular-nums text-white font-medium whitespace-nowrap">
										10:00 – 16:00
									</span>
								</li>
							</ul>
							<p className="mt-3 text-xs text-[#71717a] leading-relaxed">
								Domingo con modalidad abierta y liviana, ideal para recuperar y
								preparar la semana.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* PLANES */}
			<section id="planes" className="py-16 sm:py-20 border-t border-white/5">
				<div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 text-center">
					<p className="text-[10px] uppercase tracking-[0.18em] text-[#a1a1aa] font-bold mb-2">
						PLANES
					</p>
					<h2 className="text-[24px] sm:text-[28px] lg:text-[36px] font-black uppercase tracking-tight leading-[0.92] mb-10">
						Planes de Suscripción
					</h2>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 max-w-6xl mx-auto">
						<article className="sport-card p-6 border-white/10 flex flex-col h-full">
							<div>
								<h3 className="text-lg font-black uppercase tracking-tight mb-1">
									Plan Mensual
								</h3>
								<p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#dc2626] mb-3">
									Acceso Total Sedes
								</p>
								<p className="text-sm text-[#a1a1aa] leading-relaxed mb-4">
									Acceso a ambas sedes de Córdoba, hasta 4 clases por semana y
									Open Gym ilimitado.
								</p>
								<ul className="space-y-2 text-sm">
									<li className="flex items-center gap-2">
										<span className="text-[#dc2626] text-xs font-bold">✓</span>
										Acceso total a ambas sedes
									</li>
									<li className="flex items-center gap-2">
										<span className="text-[#dc2626] text-xs font-bold">✓</span>4
										clases por semana
									</li>
									<li className="flex items-center gap-2">
										<span className="text-[#dc2626] text-xs font-bold">✓</span>
										Open Gym ilimitado
									</li>
								</ul>
							</div>
							<a
								href={whatsappPlanUrl("Plan Mensual")}
								target="_blank"
								rel="noopener noreferrer"
								className="mt-auto inline-flex items-center justify-center min-h-[48px] w-full bg-[#dc2626] text-white text-xs font-bold uppercase tracking-wide hover:opacity-90 transition-opacity"
							>
								Contratar Plan
							</a>
						</article>
						<article className="sport-card border-2 border-[#dc2626] p-6 flex flex-col h-full relative shadow-lg shadow-[#dc2626]/10">
							<div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#dc2626] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-sm">
								Más Elegido
							</div>
							<div className="mt-2">
								<h3 className="text-lg font-black uppercase tracking-tight mb-1">
									Plan Trimestral
								</h3>
								<p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#dc2626] mb-3">
									15% de Descuento
								</p>
								<p className="text-sm text-[#a1a1aa] leading-relaxed mb-4">
									Todo lo del plan mensual con bonificación, más evaluación
									física y seguimiento de progreso.
								</p>
								<ul className="space-y-2 text-sm">
									<li className="flex items-center gap-2">
										<span className="text-[#dc2626] text-xs font-bold">✓</span>
										Evaluación física inicial
									</li>
									<li className="flex items-center gap-2">
										<span className="text-[#dc2626] text-xs font-bold">✓</span>
										Seguimiento de progreso
									</li>
									<li className="flex items-center gap-2">
										<span className="text-[#dc2626] text-xs font-bold">✓</span>
										Precio bonificado
									</li>
								</ul>
							</div>
							<a
								href={whatsappPlanUrl("Plan Trimestral")}
								target="_blank"
								rel="noopener noreferrer"
								className="mt-auto inline-flex items-center justify-center min-h-[48px] w-full bg-[#dc2626] text-white text-xs font-bold uppercase tracking-wide hover:opacity-90 transition-opacity"
							>
								Contratar Plan
							</a>
						</article>
						<article className="sport-card p-6 border-white/10 flex flex-col h-full">
							<div>
								<h3 className="text-lg font-black uppercase tracking-tight mb-1">
									Plan Anual
								</h3>
								<p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#dc2626] mb-3">
									25% de Descuento
								</p>
								<p className="text-sm text-[#a1a1aa] leading-relaxed mb-4">
									Compromiso con tu transformación. Acceso total, evaluaciones
									semestrales y merchandising oficial.
								</p>
								<ul className="space-y-2 text-sm">
									<li className="flex items-center gap-2">
										<span className="text-[#dc2626] text-xs font-bold">✓</span>
										Merchandising oficial
									</li>
									<li className="flex items-center gap-2">
										<span className="text-[#dc2626] text-xs font-bold">✓</span>
										Evaluaciones semestrales
									</li>
									<li className="flex items-center gap-2">
										<span className="text-[#dc2626] text-xs font-bold">✓</span>
										Máximo ahorro anual
									</li>
								</ul>
							</div>
							<a
								href={whatsappPlanUrl("Plan Anual")}
								target="_blank"
								rel="noopener noreferrer"
								className="mt-auto inline-flex items-center justify-center min-h-[48px] w-full bg-[#dc2626] text-white text-xs font-bold uppercase tracking-wide hover:opacity-90 transition-opacity"
							>
								Contratar Plan
							</a>
						</article>
					</div>
				</div>
			</section>

			{/* FOOTER */}
			<footer className="py-16 pb-24 bg-[#18181b] border-t border-white/10">
				<div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">
						<div>
							<h4 className="font-sans font-black text-[18px] uppercase tracking-tight mb-4">
								IMPACTO LAB
							</h4>
							<p className="text-sm text-[#a1a1aa] leading-relaxed">
								Club de Boxeo, Fuerza & Acondicionamiento en Córdoba Capital.
							</p>
						</div>
						<div>
							<h4 className="font-sans font-black text-[15px] uppercase tracking-tight mb-4">
								Sedes
							</h4>
							<ul className="space-y-2 text-sm text-[#a1a1aa]">
								<li>
									<a
										href="#sedes"
										className="hover:text-[#dc2626] transition-colors inline-block uppercase tracking-wide"
									>
										Nueva Córdoba
									</a>
								</li>
								<li>
									<a
										href="#sedes"
										className="hover:text-[#dc2626] transition-colors inline-block uppercase tracking-wide"
									>
										Cerro de las Rosas
									</a>
								</li>
							</ul>
						</div>
						<div>
							<h4 className="font-sans font-black text-[15px] uppercase tracking-tight mb-4">
								Secciones
							</h4>
							<ul className="space-y-2 text-sm text-[#a1a1aa]">
								<li>
									<a
										href="#inicio"
										className="hover:text-[#dc2626] transition-colors inline-block uppercase tracking-wide"
									>
										Inicio
									</a>
								</li>
								<li>
									<a
										href="#metodo"
										className="hover:text-[#dc2626] transition-colors inline-block uppercase tracking-wide"
									>
										Método
									</a>
								</li>
								<li>
									<a
										href="#programas"
										className="hover:text-[#dc2626] transition-colors inline-block uppercase tracking-wide"
									>
										Programas
									</a>
								</li>
								<li>
									<a
										href="#planes"
										className="hover:text-[#dc2626] transition-colors inline-block uppercase tracking-wide"
									>
										Planes
									</a>
								</li>
							</ul>
						</div>
						<div>
							<h4 className="font-sans font-black text-[15px] uppercase tracking-tight mb-4">
								Contacto
							</h4>
							<ul className="space-y-2 text-sm text-[#a1a1aa]">
								<li>
									<a
										href={whatsappUrl}
										target="_blank"
										rel="noopener noreferrer"
										className="hover:text-[#dc2626] transition-colors inline-block uppercase tracking-wide"
									>
										WhatsApp Directo
									</a>
								</li>
								<li>
									<a
										href={`mailto:${CONTACT_EMAIL}`}
										target="_blank"
										rel="noopener noreferrer"
										className="hover:text-[#dc2626] transition-colors inline-block uppercase tracking-wide break-all"
									>
										{CONTACT_EMAIL}
									</a>
								</li>
							</ul>
						</div>
					</div>
					<div className="pt-8 border-t border-white/10 text-center text-[#71717a] text-[12px] uppercase tracking-wide">
						© 2026 IMPACTO LAB. Todos los derechos reservados.
					</div>
				</div>
			</footer>
		</div>
	);
}

export default App;
