# Clinic Template - CSS Styling Guide for Dynamic Content

## Overview
CSS class reference for backend-generated HTML that integrates with the clinic template's theming system.

## Styling System

### Core Technologies
- **Styling**: Tailwind CSS + CSS Variables
- **Fonts**: Inter (sans), Raleway (headline), Lato (body)

### CSS Variables System

#### Base Variables (globals.css)
```css
:root {
  --background: 210 20% 98%;
  --foreground: 224 71% 4%;
  --primary: 173 80% 25%;
  --secondary: 174 65% 85%;
  --accent: 38 92% 50%;
  --radius: 0.5rem;
}
```

#### Theme Classes
- `.light` - Light theme
- `.dark` - Dark theme  
- `.palette-{color}` - Color palette (green, blue, rose, indigo, orange, slate, stone, violet, teal, red)
- `.v1`, `.v2`, `.v3`, `.v4` - Design variants

### Color Palettes Available
- **default** - Dark Green-Teal primary
- **green** - Nature green theme
- **blue** - Professional blue
- **rose** - Warm rose/pink
- **indigo** - Deep indigo
- **orange** - Vibrant orange
- **slate** - Neutral slate
- **stone** - Warm stone
- **violet** - Purple violet
- **teal** - Cool teal
- **red** - Bold red

### Design Variants
- **v1-v4**: Different border radius and spacing variations
- Controlled via `--radius` CSS variable

## CSS Classes for Backend HTML

### Required CSS Classes

#### Required Base Classes
```html
<!-- Wrapper for dynamic content -->
<div class="dynamic-content bg-background text-foreground">
  <!-- Your backend HTML here -->
</div>
```

#### Typography Classes
```html
<h1 class="text-4xl font-headline font-bold text-foreground">Title</h1>
<h2 class="text-3xl font-headline font-semibold text-foreground">Subtitle</h2>
<p class="text-base font-body text-muted-foreground">Body text</p>
```

#### Layout Classes
```html
<div class="container mx-auto px-4 py-8">
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    <!-- Content blocks -->
  </div>
</div>
```

#### Component Classes
```html
<!-- Cards -->
<div class="bg-card text-card-foreground rounded-lg border p-6 shadow-sm">
  <h3 class="text-xl font-semibold mb-2">Card Title</h3>
  <p class="text-muted-foreground">Card content</p>
</div>

<!-- Buttons -->
<button class="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md">
  Primary Button
</button>

<button class="bg-secondary text-secondary-foreground hover:bg-secondary/80 px-4 py-2 rounded-md">
  Secondary Button
</button>
```

### Backend HTML Structure

#### Required CSS Classes in Backend HTML
```html
<!-- Always wrap content in theme-aware container -->
<div class="bg-background text-foreground">
  
  <!-- Headers -->
  <h1 class="text-4xl font-headline font-bold text-foreground mb-6">Page Title</h1>
  <h2 class="text-3xl font-headline font-semibold text-foreground mb-4">Section Title</h2>
  <h3 class="text-2xl font-headline font-medium text-foreground mb-3">Subsection</h3>
  
  <!-- Paragraphs -->
  <p class="text-base font-body text-muted-foreground mb-4 leading-relaxed">
    Your content here...
  </p>
  
  <!-- Lists -->
  <ul class="list-disc list-inside text-muted-foreground mb-4 space-y-2">
    <li>List item 1</li>
    <li>List item 2</li>
  </ul>
  
  <!-- Images -->
  <img 
    src="image.jpg" 
    alt="Description" 
    class="w-full h-auto rounded-lg shadow-md mb-6"
  />
  
  <!-- Cards/Sections -->
  <div class="bg-card text-card-foreground border rounded-lg p-6 mb-6 shadow-sm">
    <h3 class="text-xl font-semibold mb-3">Card Title</h3>
    <p class="text-muted-foreground">Card content</p>
  </div>
  
  <!-- Buttons -->
  <a 
    href="#" 
    class="inline-block bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-md font-medium transition-colors"
  >
    Call to Action
  </a>
  
</div>
```

### Auto-Applied CSS Styles

#### These styles are automatically applied to .dynamic-content
```css
/* Dynamic content styles */
.dynamic-content {
  @apply text-foreground;
}

.dynamic-content h1 {
  @apply text-4xl font-headline font-bold text-foreground mb-6;
}

.dynamic-content h2 {
  @apply text-3xl font-headline font-semibold text-foreground mb-4;
}

.dynamic-content h3 {
  @apply text-2xl font-headline font-medium text-foreground mb-3;
}

.dynamic-content p {
  @apply text-base font-body text-muted-foreground mb-4 leading-relaxed;
}

.dynamic-content ul, .dynamic-content ol {
  @apply text-muted-foreground mb-4 space-y-2;
}

.dynamic-content img {
  @apply w-full h-auto rounded-lg shadow-md mb-6;
}

.dynamic-content a {
  @apply text-primary hover:text-primary/80 underline;
}

.dynamic-content blockquote {
  @apply border-l-4 border-primary pl-4 italic text-muted-foreground;
}
```

### Responsive Design Classes

#### Mobile-First Approach
```html
<!-- Responsive grid -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <!-- Content -->
</div>

<!-- Responsive text -->
<h1 class="text-2xl md:text-3xl lg:text-4xl font-headline">
  Responsive Title
</h1>

<!-- Responsive spacing -->
<div class="px-4 md:px-6 lg:px-8 py-6 md:py-8 lg:py-12">
  <!-- Content -->
</div>
```

### Best Practices

1. **Always use theme-aware classes**: `bg-background`, `text-foreground`, etc.
2. **Include responsive breakpoints**: `md:`, `lg:`, `xl:`
3. **Use semantic HTML structure**
4. **Sanitize all user-generated content**
5. **Test with all color palettes and themes**
6. **Ensure accessibility with proper contrast**
7. **Use consistent spacing with Tailwind utilities**

## Example: Privacy Policy Page

```html
<section class="py-16 md:py-24 bg-background">
  <div class="container mx-auto px-4">
    <!-- Header -->
    <div class="text-center mb-12">
      <h1 class="text-4xl md:text-5xl font-headline font-bold text-foreground mb-6">Privacy Policy</h1>
      <p class="text-lg text-muted-foreground max-w-2xl mx-auto">Last updated: January 2024</p>
    </div>
    
    <!-- Content -->
    <div class="max-w-4xl mx-auto space-y-8">
      <!-- Section 1 -->
      <div class="bg-card text-card-foreground border rounded-xl p-8">
        <h2 class="text-2xl font-headline font-semibold text-foreground mb-4">Information We Collect</h2>
        <p class="text-muted-foreground mb-4 leading-relaxed">
          We collect information you provide directly to us, such as when you create an account, 
          make an appointment, or contact us for support.
        </p>
        <ul class="list-disc list-inside text-muted-foreground space-y-2">
          <li>Personal identification information (name, email, phone)</li>
          <li>Medical history and health information</li>
          <li>Payment and billing information</li>
          <li>Communication preferences</li>
        </ul>
      </div>
      
      <!-- Section 2 -->
      <div class="bg-secondary/10 border border-secondary/20 rounded-xl p-8">
        <h2 class="text-2xl font-headline font-semibold text-foreground mb-4">How We Use Your Information</h2>
        <p class="text-muted-foreground mb-4 leading-relaxed">
          We use the information we collect to provide, maintain, and improve our services.
        </p>
        <div class="grid md:grid-cols-2 gap-6">
          <div class="bg-card text-card-foreground border rounded-lg p-4">
            <h3 class="text-lg font-semibold mb-2">Healthcare Services</h3>
            <p class="text-sm text-muted-foreground">Providing medical care and treatment</p>
          </div>
          <div class="bg-card text-card-foreground border rounded-lg p-4">
            <h3 class="text-lg font-semibold mb-2">Communication</h3>
            <p class="text-sm text-muted-foreground">Appointment reminders and updates</p>
          </div>
        </div>
      </div>
      
      <!-- Section 3 -->
      <div class="bg-card text-card-foreground border rounded-xl p-8">
        <h2 class="text-2xl font-headline font-semibold text-foreground mb-4">Data Security</h2>
        <p class="text-muted-foreground mb-6 leading-relaxed">
          We implement appropriate security measures to protect your personal information 
          against unauthorized access, alteration, disclosure, or destruction.
        </p>
        <div class="bg-primary/5 border border-primary/10 rounded-lg p-6">
          <h3 class="text-lg font-semibold text-primary mb-3">🔒 Security Measures</h3>
          <ul class="text-sm text-muted-foreground space-y-2">
            <li>• End-to-end encryption for all data transmission</li>
            <li>• Regular security audits and compliance checks</li>
            <li>• Restricted access to authorized personnel only</li>
            <li>• HIPAA compliant data handling procedures</li>
          </ul>
        </div>
      </div>
      
      <!-- Section 4 -->
      <div class="bg-accent/10 border border-accent/20 rounded-xl p-8">
        <h2 class="text-2xl font-headline font-semibold text-foreground mb-4">Your Rights</h2>
        <p class="text-muted-foreground mb-6 leading-relaxed">
          You have certain rights regarding your personal information under applicable privacy laws.
        </p>
        <div class="grid sm:grid-cols-2 gap-4">
          <div class="bg-card text-card-foreground border rounded-lg p-4">
            <h4 class="font-semibold mb-2">Access & Portability</h4>
            <p class="text-sm text-muted-foreground">Request copies of your personal data</p>
          </div>
          <div class="bg-card text-card-foreground border rounded-lg p-4">
            <h4 class="font-semibold mb-2">Correction</h4>
            <p class="text-sm text-muted-foreground">Update inaccurate information</p>
          </div>
          <div class="bg-card text-card-foreground border rounded-lg p-4">
            <h4 class="font-semibold mb-2">Deletion</h4>
            <p class="text-sm text-muted-foreground">Request removal of your data</p>
          </div>
          <div class="bg-card text-card-foreground border rounded-lg p-4">
            <h4 class="font-semibold mb-2">Opt-out</h4>
            <p class="text-sm text-muted-foreground">Unsubscribe from communications</p>
          </div>
        </div>
      </div>
      
      <!-- Contact Section -->
      <div class="bg-primary/5 border border-primary/10 rounded-xl p-8 text-center">
        <h2 class="text-2xl font-headline font-bold text-foreground mb-4">Questions About Privacy?</h2>
        <p class="text-muted-foreground mb-6 max-w-2xl mx-auto">
          If you have any questions about this Privacy Policy or our data practices, 
          please don't hesitate to contact us.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="mailto:privacy@clinic.com" 
             class="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-lg font-medium transition-colors">
            Email Privacy Team
          </a>
          <a href="tel:+1234567890" 
             class="bg-secondary text-secondary-foreground hover:bg-secondary/80 px-6 py-3 rounded-lg font-medium transition-colors">
            Call Us
          </a>
        </div>
      </div>
    </div>
  </div>
</section>
```

### Testing

**Test your HTML with different themes:**
- Switch between light/dark themes
- Test all 11 color palettes
- Verify responsive breakpoints
- Check accessibility contrast

This guide ensures backend-generated HTML integrates seamlessly with the template's theming system.