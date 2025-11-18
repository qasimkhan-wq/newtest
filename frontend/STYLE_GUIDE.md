# Emma Advisor Style Guide

## Brand Identity

Emma Advisor is a college preparation guidance platform with a warm, supportive, and premium feel. The design emphasizes clarity, actionability, and emotional connection while maintaining a modern, polished aesthetic.

---

## Color Palette

### Primary Colors

**Pink (Primary Brand Color)**
- `#E91E8C` - Primary pink (buttons, accents, highlights)
- `#F36E81` - Light pink (secondary accents)
- `#D01A7D` - Dark pink (hover states)
- `#C01870` - Darker pink (active states)

**Purple (Secondary Brand Color)**
- `#C33CAB` - Primary purple
- `#8A3C78` - Medium purple
- `#8B1874` - Dark purple (icons, accents)
- `#231E26` - Deep purple/black (dark backgrounds)

### Neutral Colors

**Grays**
- `#111827` - Gray 900 (primary text)
- `#374151` - Gray 700 (secondary text)
- `#6B7280` - Gray 600 (tertiary text)
- `#9CA3AF` - Gray 400 (disabled, icons)
- `#E5E7EB` - Gray 200 (borders)
- `#F3F4F6` - Gray 100 (backgrounds)
- `#F9FAFB` - Gray 50 (light backgrounds)

**Whites**
- `#FFFFFF` - Pure white (cards, backgrounds)
- `rgba(255, 255, 255, 0.8)` - White with 80% opacity (glass effects)

### Semantic Colors

**Success**
- `#10B981` - Green (progress, completion)

**Warning**
- `#F59E0B` - Orange (stretch goals)

**Error**
- `#EF4444` - Red (overdue, urgent)

**Info**
- `#06B6D4` - Cyan (progress indicators)
- `#3B82F6` - Blue (informational)

---

## Gradients

### Background Gradients

**Light Gradient (Default)**
```css
background: linear-gradient(to bottom, #FDF2F8 0%, #FAF5FF 50%, #FFFFFF 100%);
/* Tailwind: bg-gradient-to-b from-pink-50 via-purple-50/30 to-white */
```

**Pink to Purple Gradient**
```css
background: linear-gradient(to bottom, #FDF2F8 0%, #F5F3FF 100%);
/* Tailwind: bg-gradient-to-b from-pink-100 via-purple-50 to-white */
```

**Dark Gradient (Student Views)**
```css
background: linear-gradient(to bottom, #C33CAB 0%, #8A3C78 50%, #231E26 100%);
/* Used for student-facing screens */
```

### Button Gradients

**Primary Button**
```css
background: linear-gradient(to right, #EC4899 0%, #DB2777 100%);
/* Tailwind: bg-gradient-to-r from-pink-500 to-pink-600 */
/* Hover: from-pink-600 to-pink-700 */
```

**Secondary Button (Purple)**
```css
background: linear-gradient(to right, #A855F7 0%, #9333EA 100%);
/* Tailwind: bg-gradient-to-r from-purple-500 to-purple-600 */
```

**Tertiary Button (Pink to Purple)**
```css
background: linear-gradient(to right, #DB2777 0%, #9333EA 100%);
/* Tailwind: bg-gradient-to-r from-pink-600 to-purple-600 */
```

### Card Gradients

**Subtle Pink Background**
```css
background: linear-gradient(to bottom right, #FDF2F8 0%, #FAF5FF 100%);
/* Tailwind: bg-gradient-to-br from-pink-50 to-purple-50 */
```

---

## Typography

### Font Family
- **Primary:** System font stack (default Tailwind)
- **Fallback:** -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif

### Font Sizes

**Headings**
- `text-3xl` (30px) - Page titles
- `text-2xl` (24px) - Section headers
- `text-xl` (20px) - Subsection headers
- `text-lg` (18px) - Card titles

**Body Text**
- `text-base` (16px) - Default body text
- `text-sm` (14px) - Secondary text, descriptions
- `text-xs` (12px) - Labels, captions, metadata

### Font Weights

- `font-bold` (700) - Primary headings, important text
- `font-semibold` (600) - Subheadings, emphasis
- `font-medium` (500) - Button text, labels
- `font-normal` (400) - Body text

### Line Heights

- `leading-tight` - Headings
- `leading-relaxed` - Body text, descriptions
- `leading-snug` - Compact text areas

### Text Colors

- `text-gray-900` - Primary text
- `text-gray-800` - Secondary text
- `text-gray-700` - Tertiary text
- `text-gray-600` - Muted text
- `text-[#E91E8C]` - Brand accent text
- `text-white` - Text on dark backgrounds

---

## Spacing System

### Padding

**Cards**
- `p-3` (12px) - Compact cards
- `p-4` (16px) - Standard cards
- `p-5` (20px) - Spacious cards
- `p-6` (24px) - Large cards

**Buttons**
- `px-4 py-2` - Small buttons
- `px-6 py-3` - Medium buttons
- `px-8 py-4` - Large buttons

### Margins

**Vertical Spacing**
- `mb-2` (8px) - Tight spacing
- `mb-3` (12px) - Compact spacing
- `mb-4` (16px) - Standard spacing
- `mb-6` (24px) - Generous spacing
- `mb-8` (32px) - Large spacing

**Horizontal Spacing**
- `gap-2` (8px) - Tight gaps
- `gap-3` (12px) - Standard gaps
- `gap-4` (16px) - Generous gaps

### Container Widths

- `max-w-md` (448px) - Forms, narrow content
- `max-w-2xl` (672px) - Medium content
- `max-w-4xl` (896px) - Main content area

---

## Border Radius

### Rounded Corners

- `rounded-full` - Circular elements (buttons, avatars)
- `rounded-3xl` (24px) - Large cards
- `rounded-2xl` (16px) - Standard cards
- `rounded-xl` (12px) - Medium elements
- `rounded-lg` (8px) - Small elements

---

## Shadows

### Card Shadows

- `shadow-sm` - Subtle elevation
- `shadow-md` - Standard elevation
- `shadow-lg` - Prominent elevation
- `shadow-xl` - Maximum elevation

### Hover Effects

- Add `hover:shadow-md` to cards with `shadow-sm`
- Add `hover:shadow-lg` to buttons

---

## Components

### Buttons

**Primary CTA Button**
```tsx
<Button className="w-full h-14 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white rounded-full text-base font-bold shadow-lg">
  Button Text
</Button>
```

**Secondary Button**
```tsx
<Button className="w-full h-12 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white rounded-xl text-sm font-bold shadow-md">
  Button Text
</Button>
```

**Outline Button**
```tsx
<Button variant="outline" className="border-pink-300 text-[#E91E8C] hover:bg-pink-50 hover:border-pink-400 rounded-xl font-semibold">
  Button Text
</Button>
```

**Button with Icon**
```tsx
<Button className="...">
  <IconComponent className="w-4 h-4 mr-2" strokeWidth={2} />
  Button Text
</Button>
```

### Cards

**Standard Card**
```tsx
<Card className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4">
  {/* Content */}
</Card>
```

**Highlighted Card**
```tsx
<Card className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl shadow-sm border border-pink-200 p-4">
  {/* Content */}
</Card>
```

**Glass Effect Card**
```tsx
<Card className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200 p-4">
  {/* Content */}
</Card>
```

**Interactive Card**
```tsx
<Card className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 hover:border-pink-300 hover:shadow-md transition-all cursor-pointer">
  {/* Content */}
</Card>
```

### Icons

**Icon Sizing**
- `w-4 h-4` - Small icons (inline with text)
- `w-5 h-5` - Medium icons (section headers)
- `w-6 h-6` - Large icons (prominent features)

**Icon Stroke Width**
- `strokeWidth={1.5}` - Subtle, elegant
- `strokeWidth={2}` - Standard weight
- `strokeWidth={2.5}` - Bold, prominent

**Icon Colors**
- `text-[#E91E8C]` - Primary brand color
- `text-[#8B1874]` - Dark purple accent
- `text-gray-600` - Neutral icons
- `text-white` - Icons on dark backgrounds

**Icon Container**
```tsx
<div className="w-10 h-10 rounded-full bg-pink-50 flex items-center justify-center">
  <IconComponent className="w-5 h-5 text-[#E91E8C]" strokeWidth={1.5} />
</div>
```

### Progress Rings

**Small Progress Ring (40px)**
```tsx
<div className="relative w-10 h-10">
  <svg className="w-10 h-10 transform -rotate-90">
    <circle cx="20" cy="20" r="16" stroke="rgba(255,255,255,0.2)" strokeWidth="3" fill="none" />
    <circle cx="20" cy="20" r="16" stroke="#10b981" strokeWidth="3" fill="none" 
      strokeDasharray={`${2 * Math.PI * 16}`}
      strokeDashoffset={`${2 * Math.PI * 16 * (1 - progress / 100)}`}
      strokeLinecap="round" />
  </svg>
  <div className="absolute inset-0 flex items-center justify-center">
    <span className="text-xs font-bold">{progress}%</span>
  </div>
</div>
```

**Medium Progress Ring (64px)**
```tsx
<div className="relative w-16 h-16">
  <svg className="w-16 h-16 transform -rotate-90">
    <circle cx="32" cy="32" r="28" stroke="#e5e7eb" strokeWidth="4" fill="none" />
    <circle cx="32" cy="32" r="28" stroke="#06b6d4" strokeWidth="4" fill="none"
      strokeDasharray={`${2 * Math.PI * 28}`}
      strokeDashoffset={`${2 * Math.PI * 28 * (1 - progress / 100)}`}
      strokeLinecap="round" />
  </svg>
  <div className="absolute inset-0 flex items-center justify-center">
    <span className="text-sm font-bold">{progress}%</span>
  </div>
</div>
```

### Input Fields

**Standard Input**
```tsx
<Input className="h-12 rounded-xl border-gray-300 focus:border-pink-400 focus:ring-pink-400" />
```

**Input on Dark Background**
```tsx
<Input className="h-12 bg-white/15 border-white/30 text-white placeholder:text-white/50 focus:border-[#F36E81] focus:ring-[#F36E81] rounded-xl" />
```

**Chat Input**
```tsx
<Input className="pr-12 h-12 rounded-full bg-white border-gray-300 focus:border-pink-400 focus:ring-pink-400" />
```

---

## Layout Patterns

### Page Structure

**Standard Page**
```tsx
<div className="min-h-screen bg-gradient-to-b from-pink-50 via-purple-50/30 to-white">
  {/* Header */}
  <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 px-4 py-3 sticky top-0 z-10">
    {/* Header content */}
  </div>
  
  {/* Main Content */}
  <div className="max-w-4xl mx-auto px-4 py-4">
    {/* Page content */}
  </div>
</div>
```

### Grid Layouts

**2-Column Grid**
```tsx
<div className="grid grid-cols-2 gap-3">
  {/* Items */}
</div>
```

**3-Column Grid**
```tsx
<div className="grid grid-cols-3 gap-3">
  {/* Items */}
</div>
```

**Responsive Grid**
```tsx
<div className="grid md:grid-cols-2 gap-4">
  {/* Items */}
</div>
```

### Horizontal Scrolling

**Carousel**
```tsx
<div className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide">
  {/* Items with min-w-[280px] flex-shrink-0 */}
</div>
```

---

## Interaction States

### Hover States

**Cards**
- `hover:border-pink-300` - Border color change
- `hover:shadow-md` - Elevation increase
- `hover:bg-gray-50` - Background lightening

**Buttons**
- Gradient shift (from-pink-500 → from-pink-600)
- `hover:shadow-xl` - Shadow increase

**Links**
- `hover:text-[#E91E8C]` - Color change

### Active States

**Buttons**
- `active:bg-[#C01870]` - Darker background

### Disabled States

**Buttons**
- `disabled:opacity-50`
- `disabled:cursor-not-allowed`

### Transitions

**Standard Transition**
```tsx
className="transition-colors"
className="transition-all"
```

---

## Accessibility

### Color Contrast

- Ensure text on pink backgrounds uses white or very dark gray
- Maintain WCAG AA contrast ratios (4.5:1 for normal text)

### Focus States

- All interactive elements should have visible focus states
- Use `focus:border-pink-400 focus:ring-pink-400`

### Icon Labels

- Always include `aria-label` for icon-only buttons
- Use descriptive alt text for images

---

## Brand Voice in Design

### Parent-Facing Design
- **Tone:** Reassuring, professional, premium
- **Colors:** Emphasize pink (#E91E8C) and lighter tones
- **Language:** "Family HQ," "Your student," "Command center"

### Student-Facing Design
- **Tone:** Warm, supportive, teen-friendly
- **Colors:** Use purple gradients and darker backgrounds
- **Language:** "Your vibe," "Soul Scan," "Find your fit"

---

## Do's and Don'ts

### Do's ✅
- Use tight, compact spacing for information density
- Apply rounded corners consistently (rounded-2xl for cards)
- Use gradient backgrounds for CTAs
- Include icons with text for clarity
- Maintain visual hierarchy with font sizes and weights
- Use progress rings for visual feedback
- Apply glass effects (backdrop-blur) for modern feel

### Don'ts ❌
- Don't use sharp corners on primary elements
- Don't mix too many gradient directions
- Don't use pure black (#000000) - use gray-900 instead
- Don't overcrowd cards - maintain breathing room
- Don't use icons without proper sizing/stroke width
- Don't forget hover states on interactive elements
- Don't use low-contrast color combinations

---

## Implementation Notes

### Tailwind Configuration

All colors and spacing values align with Tailwind CSS defaults and custom theme extensions defined in `tailwind.config.ts`.

### Component Library

Use shadcn/ui components as the foundation, customizing with the brand colors and styling patterns defined in this guide.

### Responsive Design

- Mobile-first approach
- Use `md:` prefix for tablet/desktop breakpoints
- Ensure touch targets are at least 44x44px
- Test on various screen sizes

---

**Version:** 1.0  
**Last Updated:** Based on Emma Advisor prototype development  
**Maintained By:** Design Team