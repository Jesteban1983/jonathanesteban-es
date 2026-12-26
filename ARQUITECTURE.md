# ARCHITECTURE.md — jonathanesteban.es

## 1. Visión de Negocio y Arquitectura de Marca
- **Dominio principal:** `https://jonathanesteban.es`
- **Propósito:** Captar **clientes particulares (Prioridad 1)** y **pymes/autónomos (Prioridad 2)** en L'Hospitalet de Llobregat, Barcelona y en remoto (soporte técnico, mantenimiento, redes, licencias originales, correo corporativo).
- **Puente B2B (Prioridad 3):** Mantener una sección discreta y elegante hacia `https://jonathanesteban.dev` para proyectos B2B de desarrollo Full-Stack, automatización e Inteligencia Artificial, preparada para absorber ese dominio en el futuro sin perder autoridad SEO.
- **Tono de comunicación:** Español de España, cercano, directo, transparente y sin tecnicismos innecesarios en portada. Orientado a confianza inmediata, garantía visible y conversión rápida por WhatsApp Business.

---

## 2. Stack Técnico (Core Web Vitals 100/100)
- **Framework:** Astro 5 (SSG / Islands Architecture, 0 KB de JS por defecto).
- **Navegación fluida:** `ClientRouter` (`astro:transitions`) para transiciones suaves entre páginas tipo aplicación nativa.
- **Estilos:** Tailwind CSS v4 (configuración CSS-first con `@import "tailwindcss"`, `@theme` y `@custom-variant dark`).
- **Lenguaje:** TypeScript estricto (`astro check`).
- **Tipografía autoalojada (RGPD + CLS 0):** `@fontsource/plus-jakarta-sans` (titulares, peso 600–700, tracking ligeramente negativo `-0.02em`) y `@fontsource/inter` (cuerpo de texto, peso 400–500).
- **Imágenes:** Componente nativo `<Image />` de Astro (conversión automática a AVIF/WebP y dimensiones explícitas).
- **Iconografía:** Lucide (`lucide-astro`) con trazo fino consistente (`stroke-width="1.75"`).
- **Formularios y anti-spam:** Cloudflare Turnstile + Cloudflare Pages Function / Resend hacia `hola@jonathanesteban.es`.
- **Despliegue:** Cloudflare Pages conectado a GitHub (ramas `dev` para Preview y `main` para Producción).

---

## 3. Sistema de Diseño Senior (Claro/Oscuro + Efecto Balayage)

### 3.1 Estrategia Light / Dark Mode (Zero-FOUC)
- **Activación sin parpadeo:** Script inline bloqueante mínimo (`<script is:inline>`) en el `<head>` que lee `localStorage.getItem('theme')` o `window.matchMedia('(prefers-color-scheme: dark)')` y aplica la clase `.dark` en `<html>` antes del primer pintado.
- **Por defecto:** Si no hay preferencia guardada, iniciar en **Modo Claro** (maximiza confianza en particulares y búsquedas locales), con un interruptor accesible en la Navbar para alternar entre Claro y Oscuro (y persistir el cambio tras navegaciones con `astro:after-swap`).
- **Tokens semánticos en CSS (`src/styles/global.css`):**

| Token Semántico | Modo Claro (`:root`) | Modo Oscuro (`.dark`) | Uso |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F8FAFC` (Slate 50) | `#090D16` (Obsidian Deep) | Fondo base de la página |
| `--bg-surface` | `#FFFFFF` | `#111827` (Slate 900/950) | Tarjetas, Bento Grid, modales |
| `--bg-surface-elevated` | `#F1F5F9` | `#1E293B` | Hover de tarjetas / bloques secundarios |
| `--border-subtle` | `rgba(15, 23, 42, 0.08)` | `rgba(255, 255, 255, 0.08)` | Bordes hairline de 1px |
| `--text-primary` | `#0F172A` | `#F8FAFC` | Titulares y texto de alto énfasis |
| `--text-secondary` | `#475569` | `#94A3B8` | Párrafos, subtítulos y descripciones |
| `--accent-brand` | `#2563EB` (Blue 600) | `#38BDF8` (Sky 400) | Acento tecnológico, enlaces, badges |
| `--accent-cta` | `#059669` (Emerald 600) | `#10B981` (Emerald 500) | Botón principal WhatsApp / Conversión |

### 3.2 Fondo Difuminado / Efecto Balayage (Mesh & Aurora Glow)
Para lograr una estética de estudio de diseño senior sin cargar imágenes pesadas:
- **Capas de difuminado (CSS puro):** En el Hero y en el cierre de página, usar un contenedor absoluto `pointer-events-none overflow-hidden -z-10` con 2 o 3 orbes de degradado radial difuminados (`blur-[100px]` a `blur-[120px]`) creando un barrido tipo *balayage* orgánico:
  - *En Modo Claro:* Barrido suave de azul hielo (`rgba(37, 99, 235, 0.12)`), cian pálido (`rgba(56, 189, 248, 0.10)`) y un toque casi imperceptible de esmeralda (`rgba(16, 185, 129, 0.08)`) fundiéndose hacia `--bg-canvas`.
  - *En Modo Oscuro:* Barrido profundo de índigo/zafiro (`rgba(37, 99, 235, 0.22)`), cian eléctrico (`rgba(56, 189, 248, 0.14)`) y esmeralda oscuro (`rgba(16, 185, 129, 0.12)`), logrando profundidad atmosférica sin perder legibilidad.
- **Rejilla arquitectónica con máscara radial:** Patrón *dot-grid* o cuadrícula fina al 3–4 % de opacidad con `mask-image: radial-gradient(ellipse at center, black 35%, transparent 80%)` para que se desvanezca suavemente hacia los bordes.
- **Glassmorphism contenido:** Navbar fija con `backdrop-blur-md` (`bg-white/75` en claro, `bg-[#090D16]/75` en oscuro) y borde inferior hairline.

---

## 4. Sistema de Animaciones Sobrias (60fps, Zero Bloat)
**Regla de oro:** Prohibido usar librerías pesadas de animación (sin GSAP ni Framer Motion). Todo debe ejecutarse con **CSS puro + `IntersectionObserver` nativo (< 30 líneas de JS)** acelerado por GPU (`transform` y `opacity` únicamente).

- **Curva de aceleración maestra:** `cubic-bezier(0.22, 1, 0.36, 1)` (entrada rápida, frenado sedoso y elegante).
- **Scroll Reveal sobrio:** Elementos marcados con `data-reveal` entran con `opacity: 0; transform: translateY(14px)` → `opacity: 1; transform: translateY(0)` en `550ms`, disparados una sola vez (`unobserve` tras mostrarse). Escalonamiento (*stagger*) sutil de `70ms` entre tarjetas de una misma fila.
- **Respiración del Balayage (Ambient Drift):** Animación `@keyframes` ultralenta (`20s ease-in-out infinite alternate`) que desplaza ligeramente los orbes difuminados del fondo (`translate3d` + `scale(1.05)`), aportando vida sin distraer la lectura.
- **Micro-interacciones táctiles:**
  - Botones: `transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]` con brillo sutil en hover.
  - Tarjetas Bento: Elevación mínima (`hover:-translate-y-1`) y realce del borde (`hover:border-blue-500/30`).
  - Acordeón FAQ: Apertura suave usando CSS Grid (`grid-template-rows: 0fr` → `1fr`) sin saltos bruscos.
- **Accesibilidad de movimiento:** Bloque obligatorio `@media (prefers-reduced-motion: reduce)` que desactiva las animaciones continuas y convierte los *reveals* en instantáneos.

---

## 5. Layout, UX/UI y Arquitectura de Rutas

### 5.1 Rutas del Sitio
- `/` — Portada comercial (Conversión Particulares + Pymes + Puente B2B).
- `/particulares` — Servicios domésticos explicados sin tecnicismos.
- `/empresas` — Helpdesk, mantenimiento mensual, redes, licencias y correo para pymes/autónomos.
- `/ia-automatizacion` — Landing puente hoy (destino principal de la futura migración de `.dev`).
- `/soporte-informatico-hospitalet` — Landing SEO local para L'Hospitalet de Llobregat.
- `/soporte-informatico-barcelona` — Landing SEO local para Barcelona.
- `/aviso-legal`, `/politica-privacidad`, `/politica-cookies` — Cumplimiento LSSI y RGPD.

### 5.2 Anatomía de la Portada (`/`)
1. **Navbar flotante:** Logo/Marca (`Jonathan Esteban`), navegación limpia (`Particulares`, `Pymes`, `Tarifas`, `FAQ`), toggle Claro/Oscuro y CTA directo a WhatsApp.
2. **Hero Section (Balayage Background):**
   - Badge superior discreto con indicador de disponibilidad (*"Atención en L'Hospitalet, Barcelona y remoto"*).
   - `<h1>` de alto impacto orientado a alivio y claridad.
   - Subtítulo en lenguaje humano (cero jerga).
   - Doble CTA: Principal (`Consultar por WhatsApp`) + Secundario (`Ver tarifas transparentes`).
   - Franja de confianza: *Diagnóstico honesto · Garantía de servicio · Seguimiento a las 48h*.
3. **Bento Grid de Perfiles y Servicios:** Cuadrícula asimétrica moderna (estilo Linear/Vercel) que separa de un vistazo **Particulares** vs. **Pymes y Autónomos**, destacando los 4–6 servicios más demandados.
4. **Tarifas Transparentes:** Tarjetas limpias con precios orientativos claros ("Desde XX €"), listas de qué incluye cada servicio y botón de consulta directa con mensaje pre-rellenado de WhatsApp.
5. **Protocolo de Confianza (3 pasos):** Diagnóstico claro previo → Solución con garantía → Seguimiento proactivo a las 48 horas.
6. **Prueba Social:** Sección preparada para reseñas reales de Google Maps con enlace directo a la ficha de Google Business Profile.
7. **FAQ en Acordeón:** 6–8 preguntas clave orientadas a objeciones reales (y conectadas a Schema `FAQPage`).
8. **Banner Puente B2B (Contraste elegante):** Tarjeta destacada con borde luminoso sutil: *"¿Buscas desarrollo Full-Stack, automatización o Agentes de IA?"* con enlace hacia `https://jonathanesteban.dev` y `/ia-automatizacion`.
9. **Footer:** NAP consistente, `hola@jonathanesteban.es`, enlaces a YouTube, TikTok, Instagram y Facebook (`@soporte.jonathan`) y enlaces legales.
10. **Barra móvil fija (Mobile-First):** En pantallas `< 768px`, barra inferior discreta o botón flotante accesible para abrir WhatsApp en 1 toque.

---

## 6. SEO Técnico, SEO Local y GEO (Motores de IA)
- **Datos centralizados:** Toda la información editable (teléfono, WhatsApp, tarifas, servicios, reseñas, FAQs, redes) vivirá en `src/data/siteConfig.ts`.
- **Meta tags y Canonical:** `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph y Twitter Cards generados dinámicamente por página en `BaseLayout.astro`.
- **JSON-LD (`@graph`):**
  - `LocalBusiness` / `ComputerRepair` (área de servicio: L'Hospitalet de Llobregat y Barcelona, horario, teléfono, rango de precios).
  - `Person` (Jonathan Esteban, con `sameAs` hacia `https://jonathanesteban.dev`, YouTube, TikTok, Instagram, Facebook y LinkedIn).
  - `FAQPage` en la sección de preguntas frecuentes.
- **`public/robots.txt`:** Permitir rastreo completo a buscadores tradicionales y bots de búsqueda con IA (`OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`) apuntando a `https://jonathanesteban.es/sitemap-index.xml`.
- **Sitemap:** Integración oficial `@astrojs/sitemap` (excluyendo `/aviso-legal`, `/politica-privacidad` y `/politica-cookies`).
- **`public/llms.txt`:** Archivo Markdown estructurado en la raíz describiendo identidad, servicios, zonas de cobertura, precios orientativos, diferenciadores y contacto para facilitar citaciones en ChatGPT, Perplexity y Gemini.

---

## 7. DevSecOps, Seguridad y Accesibilidad (WCAG 2.1 AA)
- **`public/_headers` (Cloudflare Pages):**
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`
  - `Content-Security-Policy` estricta (permitiendo solo `'self'`, inline necesario para theme-init y Cloudflare Turnstile).
- **Accesibilidad:**
  - Contraste mínimo WCAG AA (4.5:1 texto normal, 3:1 grande/UI) verificado tanto en Modo Claro como en Modo Oscuro.
  - Enlace `Saltar al contenido principal` (`sr-only focus:not-sr-only`).
  - Navegación 100 % operable por teclado con `focus-visible:ring-2`.
  - Un único `<h1>` por página y jerarquía de encabezados sin saltos.

---

## 8. Plan de Migración Futura (`jonathanesteban.dev` → `jonathanesteban.es`)
1. **Vinculación previa:** Mantener `sameAs` en JSON-LD y enlaces cruzados naturales entre `/ia-automatizacion` y `jonathanesteban.dev`.
2. **Paridad de rutas:** Al migrar, replicar el contenido de `.dev` dentro de `/ia-automatizacion` y `/proyectos/*` en `.es`.
3. **Redirecciones 301 en el Edge:** Configurar Cloudflare Redirect Rules (301 permanentes) mapeando 1-a-1 `jonathanesteban.dev/*` hacia sus equivalentes en `jonathanesteban.es`.
4. **Google Search Console:** Ejecutar la herramienta oficial de *Cambio de dirección* y mantener `.dev` renovado al menos 12–24 meses solo con la redirección activa.

---

## 9. Estructura de Carpetas Sugerida
```text
/
├── public/
│   ├── _headers
│   ├── robots.txt
│   ├── llms.txt
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ui/ (ThemeToggle.astro, BalayageBg.astro, Button.astro, MobileBar.astro)
│   │   ├── sections/ (Hero.astro, BentoServices.astro, Pricing.astro, TrustProtocol.astro, Reviews.astro, FaqAccordion.astro, B2bBridge.astro)
│   │   └── layout/ (Navbar.astro, Footer.astro, SeoHead.astro)
│   ├── data/
│   │   └── siteConfig.ts
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── particulares.astro
│   │   ├── empresas.astro
│   │   ├── ia-automatizacion.astro
│   │   ├── soporte-informatico-hospitalet.astro
│   │   ├── soporte-informatico-barcelona.astro
│   │   ├── aviso-legal.astro
│   │   ├── politica-privacidad.astro
│   │   └── politica-cookies.astro
│   └── styles/
│       └── global.css
├── ARCHITECTURE.md
├── astro.config.mjs
└── package.json