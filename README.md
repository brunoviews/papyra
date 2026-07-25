# Papyra

Constructor de currículums **gratuito, de código abierto y respetuoso con tu privacidad**.
Una alternativa a FlowCV que funciona 100% en tu navegador: tus datos nunca salen de tu dispositivo.

- 📄 CVs ilimitados
- 🎨 Varias plantillas (Clásica, Compacta, Moderna, Ejecutiva) y personalización, sin paywall
- 🔒 Sin cuentas, sin servidores, sin seguimiento — todo en `localStorage`
- 🖨️ Exportación a PDF gratis e ilimitada, sin marca de agua (botón **PDF** → imprimir en A4)
- 💾 Export / Import en JSON (portable, sin lock-in)

## Desarrollo

```bash
npm install
npm run dev
```

## Stack

React + Vite + TypeScript + Zustand + React Router + dnd-kit.

## Despliegue en Vercel

El proyecto es una SPA de Vite; Vercel la detecta automáticamente.

1. Importa el repo en [vercel.com/new](https://vercel.com/new).
2. Framework: **Vite** · Build: `npm run build` · Output: `dist` (autodetectado).
3. Deploy. El `vercel.json` incluye el *rewrite* para que las rutas profundas funcionen.

O con la CLI:

```bash
npm i -g vercel && vercel
```

## Estado

Proyecto en construcción por fases. Ver [PHASES.md](./PHASES.md).

## Licencia

[MIT](./LICENSE)
