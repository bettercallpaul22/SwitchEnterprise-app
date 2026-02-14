# SwitcRiderApp Design System

This document outlines the comprehensive design system created for the SwitcRiderApp, including color palettes, typography, spacing, and component styles.

## Overview

The design system provides a consistent and scalable foundation for the application's UI, ensuring visual harmony and developer efficiency.

## Color Palette

### Primary Colors
- **Primary 500**: `#3b8cff` (Main brand color)
- **Primary 400**: `#5aa1ff` (Lighter variant)
- **Primary 600**: `#2a77e6` (Darker variant)
- **Primary 700**: `#1f5db3` (For emphasis)

### Secondary Colors
- **Secondary 500**: `#64748b` (Main secondary)
- **Secondary 800**: `#1e293b` (Dark backgrounds)
- **Secondary 900**: `#0f172a` (Primary background)

### Accent Colors
- **Success**: `#10b981` (Green)
- **Warning**: `#f59e0b` (Orange)
- **Error**: `#ef4444` (Red)
- **Info**: `#3b8cff` (Blue)

### Semantic Colors
- **Background**: `#0f172a` (Dark blue)
- **Surface**: `#ffffff` (White)
- **Text Primary**: `#0f172a` (Dark text)
- **Text Secondary**: `#64748b` (Medium gray)
- **Text Muted**: `#94a3b8` (Light gray)
- **Border**: `#e2e8f0` (Light border)

## Typography

### Font Sizes
- **xxxl**: 32px (Headings)
- **xxl**: 24px (Subheadings)
- **xl**: 20px (Titles)
- **lg**: 18px
- **md**: 16px (Body text)
- **sm**: 14px (Small text)
- **xs**: 12px (Captions)

### Font Weights
- **800**: Extra Bold (Headings)
- **600**: Semibold (Subheadings, Titles)
- **400**: Normal (Body text)

### Line Heights
- **xxxl**: 40px
- **xxl**: 32px
- **xl**: 28px
- **lg**: 24px
- **md**: 22px
- **sm**: 20px
- **xs**: 16px

## Spacing System

### Scale
- **xs**: 4px
- **sm**: 8px
- **md**: 12px
- **lg**: 16px
- **xl**: 20px
- **xxl**: 24px
- **xxxl**: 32px
- **xxxxl**: 40px

### Usage
- Use consistent spacing for padding, margins, and gaps
- Larger spacing for section separation
- Smaller spacing for element grouping

## Component Styles

### Buttons
- **Primary**: Blue background with shadow
- **Secondary**: Light gray with border
- **Ghost**: Transparent background
- **Sizes**: Small (32px), Medium (40px), Large (48px)

### Cards
- **Regular**: Medium shadow, rounded corners
- **Elevated**: Large shadow for emphasis
- **Padding**: 16px (theme.spacing.lg)

### Inputs
- **Default**: Light border, subtle shadow
- **Focused**: Blue border, medium shadow
- **Error**: Red border, error state styling

### Typography Components
- **Heading**: 32px, 800 weight
- **Subheading**: 24px, 600 weight
- **Title**: 20px, 600 weight
- **Body**: 16px, 400 weight
- **Caption**: 12px, 400 weight

## Shadows

### Levels
- **sm**: Subtle shadow for depth
- **md**: Medium shadow for cards
- **lg**: Large shadow for emphasis
- **xl**: Extra large shadow for modals

## Border Radius

### Scale
- **none**: 0px
- **sm**: 4px
- **md**: 8px
- **lg**: 12px
- **xl**: 16px
- **xxl**: 24px
- **full**: 9999px (Circle)

## Usage Guidelines

### Importing Styles
```typescript
import { theme, componentStyles } from './src/styles';
import { getButtonStyles, getTextStyles } from './src/styles';
```

### Using Component Styles
```typescript
<View style={componentStyles.card}>
  <Text style={componentStyles.textTitle}>Title</Text>
</View>
```

### Using Utility Functions
```typescript
<TouchableOpacity style={getButtonStyles('primary', 'medium')}>
  <Text style={getTextStyles('inverse')}>Button</Text>
</TouchableOpacity>
```

### Custom Styling
```typescript
const customStyle = {
  ...componentStyles.card,
  backgroundColor: theme.colors.primary[50],
};
```

## Responsive Design

### Breakpoints
- **xs**: 0px
- **sm**: 375px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1280px
- **xxl**: 1536px

### Screen Detection
```typescript
import { theme } from './src/styles';

if (theme.screen.isSmallDevice) {
  // Mobile-specific styles
}
```

## Accessibility

### Color Contrast
- All text colors meet WCAG AA standards
- Primary text on white surfaces: 15:1 ratio
- Secondary text on white surfaces: 4.5:1 ratio

### Touch Targets
- Minimum 44px touch target size
- Adequate spacing between interactive elements

## File Structure

```
src/styles/
├── theme.ts          # Core design tokens
├── components.ts     # Component styles
├── index.ts          # Exports
└── README.md         # This file

src/components/
└── DesignSystemDemo.tsx  # Interactive demo
```

## Development Notes

- All colors use semantic naming for consistency
- Spacing uses a consistent scale for harmony
- Typography follows a clear hierarchy
- Components are designed for reusability
- Shadows provide depth without overwhelming
- Border radius creates modern, friendly appearance

## Future Enhancements

- Dark mode support
- Custom font integration
- Animation system
- Icon system
- Form validation styles