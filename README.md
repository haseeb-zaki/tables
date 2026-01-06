# Kids Multiplication Tables Learning App

A production-ready Next.js web application designed for kids (ages 4-8) to learn multiplication tables through listening-based learning with voice narration.

## Features

- **Auto-Generated Tables**: All multiplication tables (2-20) are generated using loops, no hardcoded data
- **Voice Narration**: Uses Web Speech API for child-friendly English pronunciation
- **Multiple Learning Modes**:
  - Normal Mode: Text + Voice with full table display
  - Listen Only Mode: Minimal UI with voice only
  - Repeat Mode: Same line repeated continuously
- **Timer Control**: Set listening sessions for 5, 10, or 15 minutes with countdown
- **Repeat Configuration**: Each line repeats N times (default 3, configurable 1-10)
- **Full Control Panel**: Play, Pause, Restart, Previous, Next, and Mute/Unmute
- **Child-Friendly Design**: Large buttons, bright colors, high contrast, accessible

## Table Format

All tables follow the exact format:
- Display: `1 × 2 = 2`, `2 × 2 = 4`, ... `20 × 2 = 40`
- Spoken: "One times two equals two", "Two times two equals four", etc.
- Tables range from 1 × N to 20 × N for all tables (2-20)

## Tech Stack

- **Next.js 14+** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Web Speech API** (SpeechSynthesis)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
app/
  layout.tsx              # Root layout
  page.tsx                # Homepage with table cards
  table/
    [number]/
      page.tsx            # Dynamic table page
components/
  TableCard.tsx           # Homepage table card
  TableDisplay.tsx        # Table lines display
  ControlPanel.tsx        # Playback controls
  TimerSelector.tsx       # Timer selection
  ModeSelector.tsx        # Learning mode switcher
  SettingsPanel.tsx       # Repeat count settings
hooks/
  useSpeech.ts            # Web Speech API wrapper
  useTableGenerator.ts    # Table data generator
  useTimer.ts             # Countdown timer
  useTablePlayer.ts       # Main playback orchestration
utils/
  numberToWords.ts        # Number to English words
  tableData.ts            # Table generation logic
lib/
  constants.ts            # App constants
```

## Key Features Implementation

### Auto-Play System
- Automatically plays each line sequentially
- Configurable delay between lines (default 1.5s)
- Highlights current line being spoken
- Smooth auto-scrolling to current line

### Voice System
- Uses Web Speech API (SpeechSynthesis)
- Rate: 0.8 (slow, child-friendly)
- Pitch: 1 (normal)
- Cancels speech on pause
- Resumes from same position

### Loop & Repeat Logic
- Each line repeats N times before advancing (configurable)
- Full table loops automatically when complete
- Can be stopped anytime by parent/child

### Listening Time Control
- Selectable durations: 5, 10, or 15 minutes
- Visible countdown timer
- Auto-stops playback when time expires

## Accessibility

- ARIA labels on all interactive elements
- Keyboard navigation support
- Screen reader friendly
- High contrast colors
- Large touch targets (minimum 44px)

## Browser Support

Requires browsers with Web Speech API support:
- Chrome/Edge (full support)
- Safari (partial support)
- Firefox (limited support)

## License

This project is open source and available for educational use.

