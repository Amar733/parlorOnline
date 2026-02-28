# Analytics Tracking Implementation

## Overview
Implemented automatic page view tracking for GTM, Google Analytics 4, and Facebook Pixel on all `router.push()` navigation events.

## Changes Made

### 1. Created Custom Hook: `use-tracked-router.ts`
Location: `/src/hooks/use-tracked-router.ts`

This hook wraps Next.js `useRouter` and automatically sends tracking events to:
- **Google Tag Manager (GTM)** - via `dataLayer.push()`
- **Google Analytics 4 (GA4)** - via `gtag()`
- **Facebook Pixel** - via `fbq()`

### 2. Updated Files (9 files)
Replaced `useRouter` with `useTrackedRouter` in:

1. ✅ `/src/app/thank-you/page.tsx`
2. ✅ `/src/app/plan/[id]/page.tsx`
3. ✅ `/src/app/signup/page.tsx`
4. ✅ `/src/app/checkout/page.tsx`
5. ✅ `/src/app/subscription/page.tsx`
6. ✅ `/src/app/pricing/page.tsx`
7. ✅ `/src/app/login/page.tsx`
8. ✅ `/src/components/sections/service-details.tsx`
9. ✅ `/src/components/book-appointment-modal.tsx`

## How It Works

When `router.push('/some-path')` is called, the hook automatically:

```javascript
// GTM
window.dataLayer.push({
  event: 'page_view',
  page_path: '/some-path'
});

// GA4
window.gtag('event', 'page_view', { page_path: '/some-path' });

// Facebook Pixel
window.fbq('track', 'PageView');
```

## Setup Required

### Facebook Pixel
Add Facebook Pixel script to `/src/app/layout.tsx`:

```html
<script
  dangerouslySetInnerHTML={{
    __html: `
      !function(f,b,e,v,n,t,s)
      {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
      n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t,s)}(window, document,'script',
      'https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', 'YOUR_PIXEL_ID');
      fbq('track', 'PageView');
    `,
  }}
/>
```

### Google Analytics 4 (Optional)
If not using GTM, add GA4 script to `/src/app/layout.tsx`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script
  dangerouslySetInnerHTML={{
    __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'GA_MEASUREMENT_ID');
    `,
  }}
/>
```

## Testing

1. Open browser DevTools Console
2. Navigate through the app
3. Check for tracking events:
   - GTM: `console.log(window.dataLayer)`
   - GA4: Check Network tab for `collect` requests
   - FB Pixel: Check Network tab for `facebook.com/tr` requests

## Benefits

✅ Automatic tracking on all route changes
✅ No manual tracking code needed
✅ Consistent tracking across the app
✅ Supports GTM, GA4, and Facebook Pixel
✅ Type-safe implementation
