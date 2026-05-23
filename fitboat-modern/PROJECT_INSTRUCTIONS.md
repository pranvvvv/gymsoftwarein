# Project Instructions for FitBoat Modern

## Frontend Design Integration

This project uses the **Frontend-Design Skill** from Claude Code for all UI/UX work.

### When to Use Frontend-Design Skill

Whenever you're working on:
- ✅ UI components and pages
- ✅ New features with visual elements
- ✅ Design system updates
- ✅ User interface improvements
- ✅ Dashboard visualizations
- ✅ Forms and input design
- ✅ Navigation and layout
- ✅ Responsive design

### How Frontend-Design Guidance Works

**Before implementing any UI:**

1. **Understand the Purpose**
   - What problem does this interface solve?
   - Who will use it and why?

2. **Choose Bold Aesthetic Direction**
   - Pick ONE clear style: minimal, maximalist, retro, luxury, playful, etc.
   - For FitBoat: We chose "modern luxury minimalism" with teal tones
   - Be intentional, not generic

3. **Design Thinking (Typography, Colors, Motion)**
   - Typography: Distinctive fonts (not Inter/Arial everywhere)
   - Colors: Dominant primary color with sharp accents
   - Motion: High-impact animations, not scattered micro-interactions
   - Composition: Asymmetry, overlap, unexpected layouts

4. **Implement with Precision**
   - Match code complexity to aesthetic vision
   - Maximalist = elaborate animations
   - Minimalist = precise spacing and subtle details
   - Production-ready, no shortcuts

### Key Principles for This Project

**✅ DO:**
- Use bold teal (#14b8a6) as primary color
- Pair with pink accents (#ec4899) strategically
- Create smooth animations and transitions
- Apply glass morphism to premium elements
- Use generous whitespace
- Make interactions delightful

**❌ DON'T:**
- Use generic purple gradients
- Use overused fonts (Arial, Roboto, Inter everywhere)
- Create generic AI-looking designs
- Use cookie-cutter components
- Mix too many visual directions
- Add unnecessary effects

### File Locations

**Skill Definition:**
- Global: `c:\Users\shiva\AppData\Roaming\Code\User\prompts\frontend-design.md`
- Project: `.vscode\prompts\frontend-design.md`

**Using the Skill:**
When working on any frontend feature, reference this in your prompts:
```
"Build this using the frontend-design skill to ensure premium aesthetics"
or
"Apply the frontend-design skill principles for this component"
```

### Color Palette Reference

```
Primary Colors:
- Primary-50: #f0fffe (lightest)
- Primary-600: #14b8a6 (main)
- Primary-900: #134e4a (darkest)

Accent:
- Pink-600: #ec4899

Neutrals:
- Gray-900: #111827 (dark)
- Gray-50: #f9fafb (light)
```

### Typography Reference

```
Display Font: Poppins (headlines, CTAs)
Body Font: Inter (content, labels)

Font Sizes:
- 3xl: Headlines
- 2xl: Section titles
- lg: Subheadings
- base: Body text
- sm: Secondary text
- xs: Helper text
```

### Shadow System

```
shadow-soft: Light, subtle
shadow-elevated: Medium, prominent
shadow-glow: Glow effect (for highlights)
```

### Animation Timing

```
fadeIn: 0.5s ease-in
slideDown: 0.3s ease-out
pulse: 2s cubic-bezier(0.4, 0, 0.6, 1)
hover transitions: 300ms
```

## Frontend Architecture

### Component Structure
- **Layout**: Sidebar + top navigation
- **Cards**: Reusable container with optional gradient
- **Charts**: Using Recharts for visualizations
- **Forms**: Input, select, textarea components
- **Tables/Lists**: Scrollable, filterable data display

### Adding New Features

When adding a new page or feature:

1. **Create the TypeScript type** in `src/types/index.ts`
2. **Add state management** in `src/store/index.ts` if needed
3. **Create the React component** with frontend-design principles
4. **Apply the design system** (colors, spacing, animations)
5. **Make it responsive** (mobile-first approach)
6. **Test across devices** (phone, tablet, desktop)

### Styling Guidelines

- Use Tailwind classes for consistency
- Extend tailwind.config.js for custom values
- Avoid inline styles (use classes instead)
- Use CSS variables for theme switching
- Apply animations judiciously

## Performance Tips

- Code split pages with Next.js dynamic imports
- Lazy load images and charts
- Memoize expensive components with React.memo
- Use Zustand for efficient state updates
- Keep components small and focused

## Testing Checklist

Before shipping any feature:
- [ ] Works on mobile (320px)
- [ ] Works on tablet (768px)
- [ ] Works on desktop (1024px+)
- [ ] TypeScript type checks pass
- [ ] No console errors
- [ ] Animations are smooth
- [ ] Accessibility: tab navigation works
- [ ] Colors meet contrast requirements

## Code Quality

- Use TypeScript strictly (no `any` types)
- Add JSDoc comments for complex logic
- Keep components under 300 lines
- Extract reusable logic to utilities
- Test state management updates
- Follow naming conventions (camelCase for JS, PascalCase for components)

## Deployment Checklist

Before deploying:
- [ ] Environment variables configured
- [ ] API endpoints correct
- [ ] Build succeeds: `npm run build`
- [ ] No TypeScript errors: `npm run type-check`
- [ ] Lint passes: `npm run lint`
- [ ] Mock data removed/replaced with real data
- [ ] Performance metrics acceptable
- [ ] Mobile version tested
- [ ] Analytics implemented
- [ ] Error tracking in place

## Resources

- Frontend-Design Skill: `.vscode/prompts/frontend-design.md`
- PRD: `PRD.md`
- Checklist: `CHECKLIST.md`
- README: `README.md`
- Build Summary: `BUILD_SUMMARY.md`

## Future Project Setup

When starting new projects with frontend work:

1. **Copy frontend-design skill** to new project's `.vscode/prompts/`
2. **Reference this guide** in project `.instructions.md`
3. **Use Tailwind CSS** for consistent styling
4. **Follow the same component patterns** established here
5. **Apply bold aesthetic choices** following frontend-design principles

## Questions?

Refer to:
1. Frontend-Design Skill documentation
2. This file (PROJECT_INSTRUCTIONS.md)
3. README.md for technical setup
4. Build comments in the code

---

**Last Updated**: May 19, 2026  
**Skill Applied**: Frontend-Design  
**Status**: Production Ready ✅
