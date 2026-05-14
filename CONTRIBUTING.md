# Contributing to PromptForge

Thank you for your interest in contributing! PromptForge welcomes contributions from developers and designers who share our vision of building cinematic, UX‑first AI tools.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/prompt-forge.git`
3. Install dependencies: `npm install`
4. Create a branch: `git checkout -b feature/your-feature-name`
5. Make your changes
6. Run tests: `npm test`
7. Run type check: `npm run typecheck`
8. Commit with a clear message
9. Push and create a Pull Request

## Development Guidelines

### Code Style

- Use TypeScript with strict typing
- Follow existing component patterns in `/components`
- Use Tailwind CSS classes with the design system tokens defined in `globals.css`
- Keep components focused and reusable

### Commit Messages

Use clear, descriptive commit messages:

```
feat: add prompt score meter component
fix: resolve streaming indicator alignment on mobile
style: update card glassmorphism opacity
docs: add deployment guide for Render
```

### Design Principles

- **Premium feel**: Every interaction should feel deliberate and polished
- **Cinematic UI**: Dark, glowing, with depth and subtle motion
- **UX‑first**: Loading states, empty states, and edge cases must be handled
- **Performance**: Animations should be GPU‑accelerated and respect `prefers-reduced-motion`

## Reporting Issues

Please include:
- Browser and OS version
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if relevant

## Questions?

Open a discussion or reach out via GitHub Issues.
