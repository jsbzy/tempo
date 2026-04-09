# Tempo — Design System

## Colors

### Light Mode (day)
- Background: #fafaf9
- Foreground: #1a1a1a
- Muted: #999999
- Accent: #1a1a1a

### Dark Mode (night)
- Background: #0a0a0a
- Foreground: #e8e8e4 (soft warm white, not pure white)
- Muted: #555555
- Accent: #e8e8e4
- Glow: 0 0 40px rgba(232, 232, 228, 0.04)

### Functional
- Work interval: #e8e8e4 (dark) / #1a1a1a (light)
- Rest interval: #999999 (dark) / #666666 (light)
- Fasting active: same as foreground
- Sunrise gold: #d4a574 (desaturated, warm)
- Sunset amber: #c47a4a (desaturated, warm)

## Typography

- Font: JetBrains Mono (300, 400, 500, 700)
- Hero time: 96px, weight 300 (light and airy)
- Secondary time: 48px, weight 300
- Labels: 14px, weight 500, uppercase, letter-spacing 0.1em
- Body: 16px, weight 400
- Muted text: 13px, weight 400

## Spacing

- Screen padding: 32px (mobile), 48px (tablet+)
- Between sections: 24px
- Mode dots: 8px diameter, 12px gap

## Transitions

- Mode swipe: 400ms cubic-bezier(0.16, 1, 0.3, 1)
- Theme change: 2000ms ease (slow, natural crossfade)
- Tap reveal (sun times): 300ms ease opacity
- Auto-hide (sun times): 3000ms delay

## Interaction

- Swipe left/right: switch modes
- Tap clock: reveal sunrise/sunset times
- Timer controls: large tap targets (min 48px)
- Page dots: subtle indicators only (not tappable)
