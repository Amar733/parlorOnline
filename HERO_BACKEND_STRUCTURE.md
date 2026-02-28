# Hero Section - Backend Data Structure

This document explains how to structure the hero section content from your backend/CMS with support for HTML/Rich Text Editor.

## Data Structure

```typescript
interface HeroContent {
  badge: {
    html: string; // Supports HTML with inline styles
    showIcon: boolean;
  };
  heading: {
    html: string; // Supports HTML with inline styles
  };
  subheading: {
    html: string; // Supports HTML with inline styles
  };
  stats: Array<{
    value: string;
    label: string;
  }>;
  cta: {
    primary: {
      text: string;
      showIcon: boolean;
    };
    secondary: {
      text: string;
      showIcon: boolean;
    };
  };
  bottomText: {
    html: string; // Supports HTML with inline styles
  };
}
```

## Example JSON from Backend

```json
{
  "badge": {
    "html": "Built Exclusively for <span style='color: hsl(var(--accent));'>Healthcare Professionals</span>",
    "showIcon": true
  },
  "heading": {
    "html": "Everything Your Clinic Needs for <span style=\"color: hsl(var(--accent)); position: relative; display: inline-block;\">Strong Organic Growth<span style=\"position: absolute; bottom: -0.5rem; left: 0; right: 0; height: 0.25rem; background: hsl(var(--accent) / 0.5); border-radius: 9999px;\"></span></span> In One System"
  },
  "subheading": {
    "html": "Doctors don't fail online because they are bad doctors. They fail because <span style=\"font-weight: 700; color: white; border-bottom: 2px solid hsl(var(--accent) / 0.5);\">digital growth</span> requires consistency, systems, and time — things doctors don't have."
  },
  "stats": [
    { "value": "500+", "label": "Doctors Trust Us" },
    { "value": "365", "label": "Days Active Online" },
    { "value": "3X", "label": "Patient Growth" }
  ],
  "cta": {
    "primary": {
      "text": "Schedule a Free Consultation",
      "showIcon": true
    },
    "secondary": {
      "text": "Watch Demo",
      "showIcon": true
    }
  },
  "bottomText": {
    "html": "One integrated growth system, built <span style='font-weight: 600; color: hsl(var(--accent));'>exclusively for doctors</span>"
  }
}
```

## Rich Text Editor Styling Guide

### Available Theme Colors (Use CSS Variables)

```css
/* Primary Color (Teal-Green) */
color: hsl(var(--primary));

/* Accent Color (Gold) */
color: hsl(var(--accent));

/* With Opacity */
color: hsl(var(--accent) / 0.5);
background: hsl(var(--primary) / 0.2);
```

### Common Styling Patterns

#### 1. Colored Text with Underline
```html
<span style="color: hsl(var(--accent)); position: relative; display: inline-block;">
  Your Text
  <span style="position: absolute; bottom: -0.5rem; left: 0; right: 0; height: 0.25rem; background: hsl(var(--accent) / 0.5); border-radius: 9999px;"></span>
</span>
```

#### 2. Bold Text with Bottom Border
```html
<span style="font-weight: 700; color: white; border-bottom: 2px solid hsl(var(--accent) / 0.5);">
  Your Text
</span>
```

#### 3. Highlighted Text with Background
```html
<span style="background: hsl(var(--accent) / 0.2); padding: 0.25rem 0.5rem; border-radius: 0.25rem;">
  Your Text
</span>
```

#### 4. Gradient Text
```html
<span style="background: linear-gradient(to right, hsl(var(--primary)), hsl(var(--accent))); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
  Your Text
</span>
```

## CMS/Rich Text Editor Configuration

### TinyMCE Example
```javascript
tinymce.init({
  selector: 'textarea',
  plugins: 'code',
  toolbar: 'styleselect | bold italic | forecolor backcolor | code',
  style_formats: [
    {
      title: 'Accent Color',
      inline: 'span',
      styles: { color: 'hsl(var(--accent))' }
    },
    {
      title: 'Accent with Underline',
      inline: 'span',
      styles: {
        color: 'hsl(var(--accent))',
        position: 'relative',
        display: 'inline-block'
      },
      wrapper: true
    },
    {
      title: 'Bold with Border',
      inline: 'span',
      styles: {
        fontWeight: '700',
        color: 'white',
        borderBottom: '2px solid hsl(var(--accent) / 0.5)'
      }
    }
  ]
});
```

### Quill Editor Example
```javascript
const quill = new Quill('#editor', {
  theme: 'snow',
  modules: {
    toolbar: [
      ['bold', 'italic', 'underline'],
      [{ 'color': ['hsl(var(--accent))', 'hsl(var(--primary))', 'white'] }],
      ['code-block']
    ]
  }
});
```

## API Endpoint Example

### GET /api/hero-content
```typescript
// Response
{
  "success": true,
  "data": {
    "badge": { ... },
    "heading": { ... },
    "subheading": { ... },
    "stats": [ ... ],
    "cta": { ... },
    "bottomText": { ... }
  }
}
```

### PUT /api/hero-content
```typescript
// Request Body
{
  "badge": { ... },
  "heading": { ... },
  // ... other fields
}

// Response
{
  "success": true,
  "message": "Hero content updated successfully"
}
```

## Security Considerations

1. **Sanitize HTML**: Always sanitize HTML content on the backend before saving
2. **Whitelist Styles**: Only allow specific inline styles
3. **XSS Prevention**: Use DOMPurify or similar library to clean HTML

```javascript
// Backend sanitization example
import DOMPurify from 'isomorphic-dompurify';

const sanitizeHtml = (html) => {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['span', 'strong', 'em', 'b', 'i'],
    ALLOWED_ATTR: ['style'],
    ALLOWED_STYLES: {
      '*': {
        'color': [/^hsl\(var\(--\w+\).*\)$/],
        'background': [/^hsl\(var\(--\w+\).*\)$/],
        'font-weight': [/^\d+$/],
        'border-bottom': [/.*/],
        'position': ['relative', 'absolute'],
        'display': ['inline-block'],
        'bottom': [/^-?\d+(\.\d+)?(rem|px)$/],
        'left': ['0'],
        'right': ['0'],
        'height': [/^\d+(\.\d+)?(rem|px)$/],
        'border-radius': [/^\d+(\.\d+)?(rem|px)$/]
      }
    }
  });
};
```

## Usage in Component

```typescript
// Fetch from API
const [heroContent, setHeroContent] = useState(null);

useEffect(() => {
  fetch('/api/hero-content')
    .then(res => res.json())
    .then(data => setHeroContent(data.data));
}, []);

// Use in JSX
{heroContent && (
  <h1 dangerouslySetInnerHTML={{ __html: heroContent.heading.html }} />
)}
```
