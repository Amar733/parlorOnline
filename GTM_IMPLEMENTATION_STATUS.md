# GTM Tracking Implementation Status

## ✅ Completed
1. `/src/lib/gtm.ts` - Core GTM utility created
2. `/src/components/book-appointment-modal.tsx` - Appointment tracking added
3. `/src/components/sections/home-booking-form.tsx` - Appointment tracking added
4. `/src/components/layout/header.tsx` - V1Header phone/email/button tracking added

## 🔄 Remaining Updates Needed

### Header Component (V2, V3, V4)
Replace phone/email links in each version:

**V2Header topbar (line ~230):**
```tsx
<button onClick={(e) => {
  e.preventDefault();
  trackEvent.phoneClick(topbarData.phone, 'header_topbar_v2');
  setTimeout(() => window.location.href = `tel:${topbarData.phone}`, 100);
}} className="flex items-center gap-1.5 cursor-pointer bg-transparent border-0">
  <Phone className="h-4 w-4" />
  <span>{topbarData.phone}</span>
</button>

<button onClick={(e) => {
  e.preventDefault();
  trackEvent.emailClick(topbarData.email, 'header_topbar_v2');
  setTimeout(() => window.location.href = `mailto:${topbarData.email}`, 100);
}} className="hidden sm:flex items-center gap-1.5 cursor-pointer bg-transparent border-0">
  <Mail className="h-4 w-4" />
  <span>{topbarData.email}</span>
</button>
```

**V2Header button:**
```tsx
<Button onClick={() => { trackEvent.buttonClick(buttonText, 'header_primary_v2'); openModal(); }}>
```

**V3Header topbar (line ~380):**
```tsx
<button onClick={(e) => {
  e.preventDefault();
  trackEvent.phoneClick(topbarData.phone, 'header_topbar_v3');
  setTimeout(() => window.location.href = `tel:${topbarData.phone}`, 100);
}}>
```

**V4Header topbar (line ~530):**
```tsx
<button onClick={(e) => {
  e.preventDefault();
  trackEvent.phoneClick(topbarData.phone, 'header_topbar_v4');
  setTimeout(() => window.location.href = `tel:${topbarData.phone}`, 100);
}}>
```

### Footer Component
Add to all footer versions:
- Phone clicks: `trackEvent.phoneClick(phone, 'footer_contact_v1')`
- Email clicks: `trackEvent.emailClick(email, 'footer_contact_v1')`
- Social links: `trackEvent.buttonClick('social_' + name, 'footer_social_v1')`

### Hero Section
Add to all CTA buttons:
- Primary: `trackEvent.buttonClick(buttonText, 'hero_primary_v1')`
- Secondary: `trackEvent.buttonClick(buttonText, 'hero_secondary_v1')`

### Service Pages
- Service cards: `trackEvent.serviceClick(serviceName, 'services_page')`
- Detail buttons: `trackEvent.buttonClick(buttonText, 'service_detail')`

## Quick Implementation Pattern

For phone/email links:
```tsx
<button onClick={(e) => {
  e.preventDefault();
  trackEvent.phoneClick(phone, 'location_identifier');
  setTimeout(() => window.location.href = `tel:${phone}`, 100);
}} className="cursor-pointer bg-transparent border-0">
```

For buttons:
```tsx
<Button onClick={() => {
  trackEvent.buttonClick(buttonName, 'location_identifier');
  // existing logic
}}>
```

For services:
```tsx
onClick={() => {
  trackEvent.serviceClick(serviceName, 'location_identifier');
  // existing logic
}}
```
