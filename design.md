# Helo.ai — Redesign Design System

A single-page marketing landing for Helo.ai. Aesthetic brief: **neolithic + expressive + early-2000s liquid glass + prominence of RED + neo-brutalist**. It must still honor the original Helo.ai brand (red #EC1C24, black, white, warm cream).

## Concept
"Ancient signals meet modern machines." Massive carved typography (neolithic stone/monolith energy) collides with glossy Y2K liquid-glass panels and raw neo-brutalist blocks: thick black borders, hard offset shadows, exposed grid, mono labels. Red is the dominant force — large red blocks, red monoliths, red glass.

## Color
- `--red`: #EC1C24 (brand red, dominant)
- `--red-deep`: #B3121A (shadow / depth)
- `--ink`: #0C0A0B (near-black, borders + text)
- `--bone`: #F4EFE7 (warm cream base background)
- `--paper`: #FBF8F2 (lighter cream cards)
- `--white`: #FFFFFF
- `--glass-tint`: red/white translucent for liquid-glass panels
- Accent channel colors kept subtle for chips (RCS/WhatsApp/SMS/Voice/Email) but red rules.

Rule: red as dominant field color in big blocks; ink for structure; cream/white as breathing room. No purple, no soft pastel gradients.

## Typography
- Display / monolith headings: **Archivo Black** + **Bricolage Grotesque** (opsz high, weight 700-800) — expressive, carved, tight tracking, huge sizes (clamp up to ~9rem).
- Body: **Instrument Sans** — clean, readable, 400-600.
- Labels / tags / meta: **JetBrains Mono** — uppercase, letter-spaced, the neo-brutalist tag voice.
- Hierarchy through extreme size contrast. Generous line-height on body (1.6), tight on display (0.9).

## Neo-brutalist primitives
- Borders: 2-3px solid --ink everywhere.
- Hard shadows: `box-shadow: 6px 6px 0 var(--ink)` (offset, no blur). Red variant `8px 8px 0 --red`.
- No rounded corners on brutalist blocks (radius 0) — except liquid-glass panels which are heavily rounded (24-40px) and glossy.
- Exposed grid lines, coordinate ticks, mono captions like `// 01`, `[RCS]`.

## Liquid glass (Y2K)
- Panels: backdrop-blur, translucent white/red, top glossy highlight, inner light rim, soft outer glow. Aqua-era shine. Used for the hero device mock, channel cards on hover, floating chips.

## Motion (GSAP + anime.js)
- One orchestrated page-load: staggered reveal of hero monolith words (clip-path wipe up), glass panel scale-in with shine sweep.
- GSAP ScrollTrigger: pinned channel section, marquee, counters, block reveals from offset with shadow snap.
- anime.js: looping micro details — floating chips, shine sweeps, ticker.
- Marquee client logos. Magnetic buttons. Respect prefers-reduced-motion.

## Layout
- Asymmetric, grid-breaking, overlapping monoliths. Controlled density. Big negative space in cream sections, dense red blocks.
- Sections: Nav → Hero monolith → Trust marquee → Channels (RCS/WhatsApp/SMS/Voicebot/Email) → Products (Broadcast/Shortify/Conversations) → Industries tabs → Stats → Testimonials → Spotlight/news → CTA → Footer.
