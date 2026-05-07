# 🦆 Rubber Duck Debugger — Angular Edition

Un compañero silencioso para developers. Explica tu bug en voz alta o por teclado, en inglés, y al terminar el pato te susurra correcciones gramaticales — sin interrumpirte jamás.

Reescrito desde un HTML monolítico a un proyecto Angular 18 con arquitectura por componentes, signals, y un rediseño visual de estética **editorial × terminal de developer**.

## ✨ Qué se mejoró

| Antes (HTML único)                       | Ahora (Angular)                                                     |
|------------------------------------------|---------------------------------------------------------------------|
| Estética genérica de "AI dark mode"      | Sistema de diseño editorial: papel cálido + tinta + amarillo pato   |
| Tipografía Inter (genérica)              | **Fraunces** (display serif), **JetBrains Mono**, **Manrope**       |
| Pato SVG plano                           | Pato con gradientes, sombra, parpadeo, ripples al escuchar          |
| Estado en variables sueltas              | `signal()` y `computed()` reactivos                                 |
| Lógica acoplada al DOM                   | Servicios inyectables (`SpeechService`, `FeedbackService`, etc.)    |
| Layout simple centrado                   | Grid asimétrico hero + workspace + sidecard                         |
| Editor `<textarea>` plano                | Editor con cabecera tipo IDE, líneas tenues, badge de idioma        |
| Sin medidas de progreso                  | Status bar live con timer, contador de palabras y caracteres        |
| Botones uniformes                        | 3 jerarquías: primary (oscuro), accent (pato), ghost                |
| Feedback como `<ul>` simple              | Notas numeradas con categorías, contexto y sugerencias diferenciadas |

## 🏗️ Estructura del proyecto

```
rubber-duck-debugger/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── duck-hero/              # Pato animado SVG
│   │   │   ├── status-bar/             # Barra de estado live
│   │   │   ├── explanation-editor/     # Editor con cabecera tipo IDE
│   │   │   └── feedback-panel/         # Panel de notas gramaticales
│   │   ├── services/
│   │   │   ├── speech.service.ts       # Web Speech API + signals
│   │   │   ├── feedback.service.ts     # Cliente LanguageTool API
│   │   │   └── storage.service.ts      # Persistencia localStorage
│   │   ├── models/types.ts             # Interfaces TypeScript
│   │   ├── app.component.ts            # Orquestación
│   │   ├── app.component.html
│   │   └── app.component.scss
│   ├── styles.scss                     # Design tokens globales
│   ├── main.ts
│   └── index.html
├── public/favicon.svg
├── angular.json
├── package.json
└── tsconfig.json
```

## 🚀 Cómo ejecutar

```bash
# 1. Instalar dependencias
npm install

# 2. Servir en desarrollo (http://localhost:4200)
npm start

# 3. Construir para producción
npm run build
```

## 🛠️ Stack técnico

- **Angular 18** con componentes standalone
- **Signals** y `computed()` para reactividad fina
- **OnPush** change detection en todos los componentes
- **SCSS** con custom properties + design tokens
- **Web Speech API** (con fallback a teclado)
- **LanguageTool API** (gratuita, sin auth) para feedback gramatical
- Sin dependencias UI externas — todo a mano para mantener el carácter

## 🎨 Decisiones de diseño

**Paleta:** se descartó el cliché "dark theme con gradiente azul/púrpura" y se eligió un fondo de papel cálido (`#f5efe3`) que respeta el origen del concepto (un patito de hule en un escritorio físico). El amarillo del pato es el acento de marca, con púrpura y rojo reservados para estados (signal/recording).

**Tipografía:** Fraunces (serif editorial italica) para titulares y citas, JetBrains Mono para el editor y metadatos técnicos, Manrope como sans neutro para UI. La combinación crea una tensión deliberada entre "ensayo" y "terminal".

**Layout:** se rompió la simetría central del original. Hero a dos columnas (pato + manifiesto), workspace en grid 1.6fr / 1fr (editor / sidecard), tipografía con `font-feature-settings`.

**Animación:** sutil. El pato parpadea cada 6 segundos, flota suave, y al grabar inclina la cabeza con ondas en el agua. Nada distrae — porque el pato debe permanecer en silencio.

## 📝 Licencia

MIT — usa, modifica, comparte.
