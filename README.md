# CINTA ROJA

Videojuego 2D de terror psicológico con estética VHS.

## Stack Tecnológico

- Vite
- Vanilla JavaScript
- Phaser 3
- HTML5 Canvas
- Pixel Art
- Resolución: 1280x720

## Instalación

```bash
npm install
npm install phaser
```

## Ejecutar

```bash
npm run dev
```

El juego se abrirá en `http://localhost:3000`

## Estructura del Proyecto

```
cinta-roja/
├── public/
│   └── assets/          # Assets del juego
├── src/
│   ├── config/
│   │   └── gameConfig.js
│   ├── scenes/          # 11 escenas del juego
│   ├── systems/         # Sistemas del juego
│   ├── data/            # Datos del juego
│   └── main.js
├── index.html
└── package.json
```

## Niveles

1. Tutorial — Apartamento de Adrián
2. Calle lluviosa — Lucía Torres
3. Ferretería — Jorge Eliécer Gaitán
4. Puente peatonal — Marina Leal
5. Zona industrial — Camilo Cifuentes
6. Corredor clínico — Marta Urrutia
7. VHS / Recuerdo 1
8. Vigilancia nocturna — Héctor Salinas
9. Carretera urbana — Tomás Vera
10. VHS / Recuerdo 2 — El Operador
11. Edificio Orfeo / Incendio final

## Controles

- WASD o Flechas: Movimiento
- ESC: Menú / Volver
- E: Interactuar (próximamente)

## Estado Actual

ENTREGA 1 completada:
- ✅ Proyecto base configurado
- ✅ Menú principal funcional con estética VHS mejorada
- ✅ Sistema de guardado con localStorage
- ✅ 11 escenas preparadas
- ✅ Tutorial básico con movimiento
- ✅ Placeholders funcionales (no requiere assets)
- ✅ Código preparado para assets reales

## Assets

El juego funciona con placeholders visuales. Los assets reales son opcionales:

- Ver especificaciones: `public/assets/ASSETS_MENU_ESPECIFICACIONES.md`
- Guía rápida: `public/assets/GUIA_RAPIDA_ASSETS.md`
- Carpeta de assets: `public/assets/ui/menu/`

El código detecta automáticamente si los assets existen y usa placeholders si no.

## Próximas Entregas

- Sistema de diálogos
- Sistema de interacción
- Assets pixel art
- Mecánicas de gameplay
- Efectos VHS
- Audio y música
