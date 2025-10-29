# Font Size and Color Updates

## Summary

This document describes the changes needed to increase font sizes and make colors darker with a dark brown woodish color scheme, while keeping Legend fonts unchanged.

## Color Scheme Changes

### Old Colors → New Colors
- `#8b6f47` (saddle brown) → `#5a3d2b` (darker wood brown)
- `#6d5635` (dark brown) → `#4a3520` (very dark brown)
- `#4a3520` (very dark brown) → `#3d2f1f` (darkest brown - for body text)
- Keep `#d4af37` (gold) as is for accents

## Changes by File

### 1. AboutExplorer.jsx
**Location**: `frontend/src/components/sections/AboutExplorer.jsx`

**Changes**:
- Name heading: `text-3xl` → `text-4xl`, color `#8b6f47` → `#5a3d2b`
- Title: `text-xl` → `text-2xl`, color `#6d5635` → `#4a3520`
- Tagline: `text-lg` → `text-xl`, color `#8b6f47` → `#5a3d2b`
- Bio: `text-base` → `text-lg`, add color `#3d2f1f`
- Contact section heading: `text-2xl` → `text-3xl`, color `#8b6f47` → `#5a3d2b`
- Contact items: add `text-lg` and `text-[#3d2f1f]`
- Icons: `w-5 h-5` → `w-6 h-6`, color `#8b6f47` → `#5a3d2b`
- Education heading: `text-2xl` → `text-3xl`, color `#8b6f47` → `#5a3d2b`
- Degree: `text-lg` → `text-xl`, color `#4a3520` → `#3d2f1f`
- University: no size specified → `text-lg`, color `#6d5635` → `#4a3520`
- Details: `text-sm` → `text-base`, color `#8b6f47` → `#5a3d2b`
- Note: `text-sm` → `text-base`, color `#6d5635` → `#4a3520`
- Borders: `#8b6f47` → `#5a3d2b`

### 2. WorkExperience.jsx
**Location**: `frontend/src/components/sections/WorkExperience.jsx`

**Changes**:
- Intro quote: `text-lg` → `text-xl`, color `#6d5635` → `#4a3520`
- Role heading: `text-2xl` → `text-3xl`, color `#4a3520` → `#3d2f1f`
- Company: `text-xl` → `text-2xl`, color `#8b6f47` → `#5a3d2b`
- Period/Location: `text-sm` → `text-base`, color `#6d5635` → `#4a3520`
- Achievement heading: `text-lg` → `text-xl`, color `#8b6f47` → `#5a3d2b`
- Achievement items: `text-sm` → `text-base`, color `#3d2f1f` stays
- Footer quote: `text-base` → `text-lg`, color `#6d5635` → `#4a3520`
- Borders: `#8b6f47` → `#5a3d2b`

### 3. Skills.jsx
**Location**: `frontend/src/components/sections/Skills.jsx`

**Changes**:
- Intro quote: `text-lg` → `text-xl`, color `#6d5635` → `#4a3520`
- Category heading: `text-xl` → `text-2xl`, update colors `#8b6f47` → `#5a3d2b`, `#6d5635` → `#4a3520`
- Skill badges: `text-sm` → `text-base`, color `#4a3520` → `#3d2f1f`
- Icons: `w-6 h-6` (keep same)
- Footer quote: `text-lg` → `text-xl`, color `#6d5635` → `#4a3520`
- Borders: `#8b6f47` → `#5a3d2b`

### 4. Projects.jsx
**Location**: `frontend/src/components/sections/Projects.jsx`

**Changes**:
- Intro quote: `text-lg` → `text-xl`, color `#6d5635` → `#4a3520`
- Project name: `text-2xl` → `text-3xl`, color `#4a3520` → `#3d2f1f`
- Date: `text-sm` → `text-base`, color `#6d5635` → `#4a3520`
- Description: `text-base` → `text-lg`, color `#3d2f1f` stays
- Tech section label: `text-sm` → `text-base`, color `#8b6f47` → `#5a3d2b`
- Tech badges: `text-xs` → `text-sm`, color `#4a3520` → `#3d2f1f`
- Footer quote: `text-base` → `text-lg`, color `#6d5635` → `#4a3520`
- Borders: `#8b6f47` → `#5a3d2b`

### 5. ScrollModal.jsx
**Location**: `frontend/src/components/ScrollModal.jsx`

**Changes**:
- Title: `text-4xl md:text-5xl` → `text-5xl md:text-6xl`, color `#4a3520` → `#3d2f1f`
- Content text color: `#3d2f1f` stays
- Border: `#8b6f47` → `#5a3d2b`

### 6. Legend.jsx - NO CHANGES
**Location**: `frontend/src/components/sections/Legend.jsx`
**Keep all fonts and colors as-is per user request**

##Manual Update Steps

Since hot reload is interfering, here's how to make the updates manually:

1. Stop all running servers:
   ```bash
   taskkill /F /IM node.exe
   taskkill /F /IM python.exe
   ```

2. Use find-and-replace in your IDE for color updates:
   - Find: `text-\[#8b6f47\]` Replace: `text-[#5a3d2b]` (except in Legend.jsx)
   - Find: `text-\[#6d5635\]` Replace: `text-[#4a3520]` (except in Legend.jsx)
   - Find: `border-\[#8b6f47\]` Replace: `border-[#5a3d2b]` (except in Legend.jsx)

3. Manually adjust font sizes in each file as listed above

4. Restart the development server:
   ```bash
   cd frontend
   npm start
   ```

## Alternative: Use Tailwind Config

Add to `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      'wood-dark': '#5a3d2b',
      'wood-darker': '#4a3520',
      'wood-darkest': '#3d2f1f',
    },
    fontSize: {
      '2xs': '0.625rem',
    }
  }
}
```

Then use `text-wood-dark`, `text-wood-darker`, `text-wood-darkest` in components.
