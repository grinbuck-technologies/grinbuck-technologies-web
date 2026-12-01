export const SITE_URL = "https://grinbuck.com";
export const SITE_LEGAL_NAME = "Grinbuck Technologies Inc.";
export const SITE_DESCRIPTION =
  "Grinbuck Technologies builds hardware and software products in Victoria, BC, and runs a two-way trade venture between India and Canada.";
export const SITE_LOCATION = "Victoria, British Columbia";
export const SITE_LOCATION_SHORT = "Victoria, BC";
export const CONTACT_EMAIL = "admin@grinbuck.com";
export const ETSY_SHOP_URL = "https://www.etsy.com/ca/shop/GrinbuckTech";

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
export const MOTION_OK_QUERY = "(prefers-reduced-motion: no-preference)";

export const Z_NAV = 10;

// Centered content column plus its gutter. The gutter still applies on
// small screens, where the viewport is narrower than the cap.
export const SECTION_MAX_WIDTH = "1280px";
export const SECTION_PADDING_X = "clamp(1.25rem, 4vw, 2rem)";
export const SECTION_PADDING_Y = "clamp(4.5rem, 10vw, 7.5rem)";

// Nav dimensions
export const NAV_HEIGHT = 72; // px, sticky header height
export const NAV_SCROLL_OFFSET = 92; // px, NAV_HEIGHT + 20px breathing room; shared by Lenis offset and scrollMarginTop
export const NAV_SHADOW_THRESHOLD = 8; // px scrollY at which the nav border brightens

// Scroll
export const SCROLL_DURATION = 1.2; // seconds, Lenis scrollTo duration

// Animation
export const ANIM_DURATION_ENTER = 1; // seconds, hero mount
export const ANIM_DURATION_REVEAL = 0.85; // seconds, scroll reveal
export const ANIM_DURATION_BAR = 1.4; // seconds, data-bar fill
export const ANIM_STAGGER = 0.12; // seconds, between staggered hero elements
export const ANIM_DELAY_ENTER = 0.15; // seconds, initial delay before the hero plays
export const ANIM_Y_HERO = 24; // px, initial y offset for hero elements
export const ANIM_Y_REVEAL = 48; // px, initial y offset for scroll-reveal elements
export const ANIM_Y_HERO_EXIT = 90; // px, how far hero content drifts up as it scrolls away
export const HERO_EXIT_SCALE = 0.96; // hero content scale at the end of its scroll-out
export const REVEAL_TRIGGER_START = "top 85%"; // ScrollTrigger start for reveals
