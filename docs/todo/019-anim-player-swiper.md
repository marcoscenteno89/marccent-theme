# Todo for Marcos: AnimPlayer markup (task 019, PR #301)

**Question:** the React AnimPlayer (`components/visuals/animations.js`) shows its cards in a Swiper slider. The markup
contract in #301 shows them as a plain grid of cards instead. Should the markup keep the Swiper slider (the same as the
React player) or stay a plain grid?

**Why it matters:** the Swiper slider is a visible change on any site that uses the player. A plain grid shows every
card at once and drops the slider controls.

**Recommendation:** keep the plain grid. The markup is the same on every host, and the player's cards already show
every animation, so the slider only saves room. If you want the slider, the setup can add the Swiper, the same way
the carousel does (`core/components.js`, `define('carousel')`).

**Status:** the contract in #301 uses the plain grid. If you say no to the grid, the markup changes before the PR merges.
Nothing is blocked by this for the other tasks.

**Give to:** Marcos.
