# Specification

## Summary
**Goal:** Generate 10 unique static image assets for Dubai sightseeing attractions and update the Dubai destination page so each attraction card displays its own unique image and an INR entry fee.

**Planned changes:**
- Add 10 unique Dubai attraction images under `frontend/public/assets/generated/` (Burj Khalifa, Dubai Mall, Palm Jumeirah, Desert Safari, Dubai Frame, Gold Souk, Burj Al Arab, Dubai Creek, Miracle Garden, Atlantis The Palm)
- Update `Dubai.tsx` attraction cards to reference each unique image file with no broken paths
- Add an INR entry fee line to each attraction card description (e.g., "Entry: approx. ₹1,200 per person" or "Entry: Free")
- Leave hotel listings, hotel images, and all other destination pages unchanged

**User-visible outcome:** The Dubai attractions section displays 10 visually distinct attraction cards, each with its own photo and an approximate INR entry fee, with no broken images.
