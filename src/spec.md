# Specification

## Summary
**Goal:** Add the generated party branding images to the site and replace Vision & Values Lucide icons with the custom icon artwork.

**Planned changes:**
- Add the generated image files to `frontend/public/assets/generated/` using the exact filenames referenced by the UI.
- Ensure the Home hero uses `hero-banner.dim_1600x900.png` as its background image and renders without broken links.
- Ensure the party logo `party-logo.dim_512x512.png` renders in both the header and footer.
- Update the Vision & Values section to display the four custom icons from `values-icons-set.dim_256x256.png` (shield, handshake, equality, rights/scroll) instead of Lucide icon components.

**User-visible outcome:** The site displays the new hero banner and party logo without broken images, and the Vision & Values cards show the four custom icon graphics across common screen sizes.
