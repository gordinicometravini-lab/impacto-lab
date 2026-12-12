# REGLAS OBLIGATORIAS DEL PROYECTO — IMPACTO LAB

## 1. PROTOCOLO ANTES DE EDITAR (PROHIBIDO ADIVINAR)
- NUNCA edites un archivo sin haberlo leído completo primero con `Read`.
- NUNCA inventes hooks, librerías ni archivos nuevos fuera de `src/` sin confirmación explícita.
- NUNCA modifiques `package.json`, `vite.config.ts` ni `tsconfig*.json` salvo que se indique expresamente.

## 2. SISTEMA DE DISEÑO CERRADO
- Stack: React + TypeScript estricto (`noUnusedLocals: true`) + Tailwind CSS v4 (`@import "tailwindcss";` en UTF-8 sin BOM).
- Tipografía: Únicamente sans-serif deportiva (`"Inter", system-ui, -apple-system, sans-serif`). PROHIBIDO usar `Playfair Display`, `Georgia` o cualquier fuente `serif`.
- Paleta exclusiva: Fondo `#09090b`, superficies `#18181b`, texto `#ffffff` / `#a1a1aa`, acento único `#dc2626`.
- Layout: `document.documentElement.scrollWidth <= document.documentElement.clientWidth` en `1440px`, `820px` y `390px`. El botón flotante de WhatsApp nunca puede cubrir texto ni tarjetas.

## 3. DEFINICIÓN DE TERMINADO (OBLIGATORIO EN CADA TAREA)
Antes de responder que una tarea está lista, DEBES ejecutar y verificar en 0 errores:
1. `npx @biomejs/biome check ./src --css-parse-tailwind-directives=true`
2. `npx tsc --noEmit`
3. `npm run build`
Si cualquiera de los 3 comandos falla, corrige el error inmediatamente antes de concluir.
