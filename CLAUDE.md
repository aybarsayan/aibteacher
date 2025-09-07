# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 14 educational portal for Kariyer Koleji's AI and IB program, providing weekly curriculum information for grades 1-4. The application uses React 18, TypeScript, Tailwind CSS v4, and shadcn/ui components.

## Key Commands

```bash
# Development
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint

# Data Management
node scripts/update-curriculum-data.js  # Update curriculum data from markdown files
```

## Architecture

### Core Structure
- **Next.js App Router**: Uses the app directory structure with `app/page.tsx` as the main entry point
- **Component Library**: shadcn/ui components in `components/ui/` with New York style configuration
- **Styling**: Tailwind CSS v4 with CSS variables for theming
- **Data Flow**: Static curriculum data generated from markdown files in `data/` directory

### Key Files
- `components/curriculum-data.ts`: Auto-generated curriculum data (4196 lines) from markdown sources
- `scripts/update-curriculum-data.js`: Parses markdown files and generates TypeScript data structure
- `data/*.md`: Source markdown files for grades 1-4 curriculum content

### Component Organization
The application follows a modular component structure:
- Page components: `header`, `hero-section`, `curriculum-overview`, `teacher-info`, `footer`
- Grade detail views: `grade-detail` component for displaying weekly curriculum
- UI primitives: Extensive shadcn/ui component library with 50+ components

### Path Aliases
- `@/*`: Maps to project root for clean imports
- Components, utils, ui, lib, and hooks have dedicated aliases

## Development Notes

- Package manager: pnpm (v9.15.3)
- Font system: Montserrat and Open Sans with variable weights
- Analytics: Vercel Analytics integrated
- TypeScript: Strict mode enabled with bundler module resolution