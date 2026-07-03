University Bulletin Board Design System

This pixel-art retro bulletin board captures the tactile feel of campus life through chunky typography, torn paper textures, and hand-drawn aesthetics. The interface serves as a public message board where students share opportunities, notices, and community moments in a nostalgic, analog-inspired digital space.

## Colors

**Pixel-Letterpress Character:** Deep, warm browns and rich terracottas anchor the interface with the credibility of traditional print media. The color palette features slightly warmer-than-neutral tones that evoke office supplies, vintage papers, and coffee-stained campus bulletins.

### Primary
- **Cork (#b8804a)**: The primary "cork" color forms the background and gives the interface its organic, office-supply feel. Used on body background, header background, and as subtle textures throughout. The hue suggests cork boards, bulletin boards, and office materials.

### Secondary  
- **Ink (#1a1a1a)**: The primary text color with near-black depth. Used for all body text, descriptions, and meta information. Provides maximum readability contrast against paper backgrounds while maintaining the dense, information-heavy feel of campus notice boards.

### Tertiary
- **Paper (#f4e9c8)**: Creamy off-white that serves as the main card backgrounds and paper surfaces. Evokes typed pages, newsprint, and the tactile quality of academic materials. Slightly warmer than pure white to reduce eye strain.

### Neutral
- **Sticky-Yellow (#ffd84d)**: Warm yellow used for accent elements, highlights, and special notices. Suggests caution tape, highlighters, and campus event colors.

- **Sticky-Pink (#ff8ab8)**: Soft pink for nurturing content like roommate requests and study groups. Evokes the warmth of community posts.

- **Sticky-Mint (#8aff9e)**: Fresh green for events and announcements. Conveys energy and campus activity.

- **Sticky-Blue (#8ad4ff)**: Bright blue for news and official notices. Suggests trust and important information.

- **Accent-Red (#e63946)**: Warning and error colors, used for submit buttons and important actions. Remains accessible even in the pixel aesthetic.

### Named Rules
**The Retro Board Rule.** The interface uses torn edges, pixel borders, and sticky note aesthetics to evoke the feeling of handwritten campus notices pinned to a bulletin board with thumbtacks.

**The Typewriter Density Rule.** Body text uses VT323 monospace at increased tracking to simulate the feel of densely typed campus notices, while display uses Press Start 2P to suggest official campus branding and dramatic headlines.

## Typography

**Display Font:** Press Start 2P (with Courier New fallback)

**Body Font:** VT323 (with Courier New fallback)

**Character:** Cold, academic, and information-dense. The monospace pairing reads like typed campus notices, with VT323's slightly wider glyphs reducing eye strain during extended reading of campus announcements.

### Hierarchy
- **Display** (bold, clamp(12px, 4vw, 24px), 1.2): For main headlines, board titles, and important campus announcements. Used on h1 elements and board titles.
- **Headline** (bold, 14px, 1.2): For section headers, category labels, and form titles. Used in the board controls and card headers.
- **Title** (normal, 11px, 1.4): For card titles and post headlines. The uppercase tracking and slight rotation simulate handwritten campus postings.
- **Body** (normal, 20px, 1.4): For post descriptions, metadata, and form content. Max line length of 65-75ch respected for readability.
- **Label** (normal, 10px, 1.8): For timestamp, category, and meta information. Upper camel case used in some contexts for campus notice conventions.

### Named Rules
**The Tilt Tolerance Rule.** Board posts use subtle rotation (-3deg to +3.5deg) to simulate the natural unevenness of hand-pinned campus notices, with more rotation for younger posts (new content) and less for established ones.

**The Pin Spacing Rule.** Post pins are positioned away from card edges to simulate the mechanical reality of thumbtacks, ensuring the visual "jaw" of the paperclip attaches cleanly to the top edge.

## Elevation

**Tonal Layering with Pixel Shadows:** The system uses a combination of hard pixel borders, torn edges, and soft shadows to create depth while maintaining the retro computing aesthetic. Cards feel like physical paper elements with simulated depth through:

- Hard 2px pixel borders in ink color
- Stepped shadows (2px then 4px offset) creating a stepped appearance
- Subtle hover states with translateY(-2px) and border color shifts
- Torn-edge clip-path for realistic paper cut effects

**Shadow Vocabulary:**
- **Pixel Shadow:** 2px 2px then 4px 4px 0 var(--ink) - main card depth
- **Pixel Shadow SM:** 2px 2px 0 var(--ink) - filter buttons, controls
- **Paperclip Drop Shadow:** Multi-layered drop shadow simulating the physical paperclip grip

### Named Rules
**The Hand-Crafted Rule.** All paper textures, edges, and imperfections are CSS-only, avoiding SVG illustrations to maintain cross-platform performance while still capturing the analog feel.

## Components

### Board Cards
**Shape:** Torn-edge clip-path with 8px padding and pt-6 for pin space. Cards feel like torn paper with authentic ragged edges.

**Primary:** Background colors from sticky palette (#ffd84d, #ff8ab8, #8aff9e, #8ad4ff), paper (#f4e9c8), and yellow (#b8804a) matching the named sticky colors used to categorize content types. Text uses ink (#1a1a1a) for maximum readability.

**Hover / Focus:** Translate Y by -2px, border color shifts toward paper, and shadow increases subtly to simulate lifting the paper from the board.

**AD Tape:** Bright yellow (#ffb703) diagonal tape ribbon in top-right corner with bold uppercase text, simulating sponsored content in bold letters on campus boards.

### Submit Card
**Shape:** Same torn-edge shape as BoardCard but with -1deg rotation to distinguish it from regular posts, simulating informal posting interfaces.

**Primary:** Paper background (#f4e9c8) with pixel-border and pixel-shadow for depth. Submit button uses accent-red (#e63946) with paper text for high visual contrast.

**States:** Active scale-97 effect for buttons, hover backgrounds shift toward cork color, focus rings match category button active states.

### Filter Tabs
**Shape:** Pixel-border with pixel-shadow-sm, 12px height, 8px gap between buttons.

**Primary:** Active tab uses ink (#1a1a1a) background with paper text; inactive uses paper background with ink text. Smooth color transitions between states.

### Category Chips (SubmitForm)
**Style:** Pixel-border with subtle background transitions. Active category uses ink background with paper text; inactive uses transparent background with ink text.

### Navigation Elements
**Marquee:** Pixel-border, ink background with paper text, continuous 30s scroll animation for deadlines and scrolling text effects.

### Admin Link
**Style:** Pixel-border, pixel-shadow, mint background (#8aff9e) with uppercase tracking and slight 1deg rotation to distinguish from regular posts.

### Buttons
- **Primary:** pixel-border with pixel-shadow-sm, ink background, paper text, hover lift effect
- **Destructive:** Same as primary but with accent-red background
- **Ghost:** Transparent with hover ink background, maintains pixel-border for consistency

### Paperclip Icon
**Style:** 18x18 pixel-art rendered SVG with metallic gradients simulating the physical appearance of a brass paperclip.

### Pin Icon  
**Style:** 18x18 pixel-art SVG with color-coded categories (red=news, blue=article, green=event, yellow=student) using bright, saturated colors that pop against the paper backgrounds.

### Author Chip
**Style:** Compact inline element with appropriate spacing for the timeline feel of campus posts.

### Image/Video Media
**Style:** Pixel-border white background with pixel-shadow, image-rendering: pixelated for crisp 8-bit appearance, dark notch where paperclip grips the edge.

## Do's and Don'ts

### Do:
- **Do** use torn edges and pixel borders consistently for all paper-like elements
- **Do** maintain the 2px corner radius for visual hierarchy while using torn-edge for authenticity  
- **Do** use sticky colors to categorize content types (yellow=student, pink=student, mint=event, blue=news, yellow=news)
- **Do** include subtle rotation (-3deg to +3.5deg) to simulate hand-pinning
- **Do** place pins in the top center area, away from card edges
- **Do** use pixel-art paperclip SVGs rather than hand-drawn illustrations
- **Do** maintain 20px body font size for optimal readability on mobile
- **Do** use uppercase label text for important information (NEWS, ARTICLE, STUDENT, EVENT, AD)

### Don't:
- **Don't** use side-stripe borders for cards or sections
- **Don't** use 32px+ border-radius on cards or sections  
- **Don't** use hand-drawn sketchy SVG illustrations for paper textures
- **Don't** use repeating-linear-gradient diagonal stripe backgrounds
- **Don't** use decorative grid backgrounds or CSS-only paper grain filters
- **Don't** use numbered section markers (01, 02, 03) above every section
- **Don't** let text overflow its container on mobile
- **Don't** use glassmorphism effects or backdrop-filter on cards
- **Don't** pair similar fonts instead use Press Start 2P + VT323 contrast axis