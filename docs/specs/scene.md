# Scene: a component of placed layers

Status: spec, decided by Marcos on 2026-12-11 (typed: "work on it now"). See PRODUCT-LINE.md section 9, Decisions, 2026-12-11. Issues: #819 (core), #820 (Orbit content slot), #821 (layer list), #822 (Scenery removed), #823 (patterns). Tasks: docs/tasks/marccent-theme/101 to 104, docs/tasks/marccent-patterns/105-scene-patterns.md.

This file is the spec. A Code agent builds from it. Where it says "decided", do not change it without Marcos.

## 1. What it is

A scene is a box. Its children are layers, and each child is placed by its edges: any of `top`, `bottom`, `left` and `right` (D6), each a size inside the scene's own box. A child with no edge set sits in the centre. Children stack in list order: the first child is at the back, the last is in front.

A scene takes **any number of children, several, not one**, and each child is a block or a container (a component, a scene, an Orbit, or any other container). Marcos, 2026-12-11: "allow children which includes blocks and containers not a single child". Every child is absolutely positioned as its own `.scene-item`.

Classification (PRODUCT-LINE.md section 4.5): a **component**. Rule 2 applies: it writes markup that depends on each child's place among the others (its stacking order). It has no look of its own beyond the stacking and placement; its look comes from its children and the theme's classes.

## 2. Markup (the HTML output, no JavaScript needed for placement)

```html
<div class="scene" data-component="scene" style="--scene-ratio: 1 / 1" role="group" aria-label="Solar system">
  <div class="scene-item" style="--scene-left: 50; --scene-top: 50"> ...child 1 (back)... </div>
  <div class="scene-item" style="--scene-left: 30; --scene-top: 40"> ...child 2... </div>
  <div class="scene-item" style="--scene-left: 80; --scene-top: 10"> ...child 3 (front)... </div>
</div>
```

- `.scene` is `position: relative`, `width: auto` (it takes the width its container gives it), `height: auto`, `aspect-ratio: var(--scene-ratio, 16 / 9)`, `max-width: 100%`, `margin: 0`, and `overflow: clip`. It sets no `width` and no outer margin (rule 9: its container decides both).
- `.scene-item` is `position: absolute`, `max-width: 100%`. Each edge set (`top`, `bottom`, `left`, `right`) writes a custom property (`--scene-top`, and so on) that the CSS reads as that edge. With no edge set: `top: 50%; left: 50%; translate: -50% -50%` (the child's centre sits at the scene's centre). Its width and height come from its own settings (D6). The scene sets no width on a child.
- `--scene-top`, `--scene-bottom`, `--scene-left`, `--scene-right`, `--scene-width` and `--scene-height` are plain numbers, set only when the setting is set (D6). The style attribute is the one place values are written; the theme's CSS reads them. Without JavaScript the layout is correct.
- Every item that is `hidden` is removed from layout and from the tab order (`display: none`, the browser's own rule).

## 3. Settings (settings.json)

Scene (type container, version 1):
- `layers`: a list of SceneItem (type content). Any number of items, several is the normal case. Order = stacking (last is front).
- `ratio`: the shape, a choice from the theme's ratio tokens: `square` (1 / 1), `wide` (16 / 9, the default), `tall` (4 / 5). Its value becomes `--scene-ratio`.
- `label`: text, optional. Gives `aria-label` on the root. Without it the root has no role.

SceneItem (type container, version 1). Its parent is Scene: `parent: "Scene"` in `markup/settings.json` (PRODUCT-LINE.md 4.5, children). It is allowed only inside a Scene.
- `content`: one block or one container: any component, a scene, an Orbit, or any other container. A SceneItem holds one child; the scene holds many SceneItems.
- `top`, `bottom`, `left`, `right`: placement (D6). Any of them, number, unset by default. Unset: that edge is not used. None set: the centre.
- `width`, `height`: the child's own size (D6), number, unset by default.

Naming: the settings use full words (`layers`, `ratio`, `label`), and shapes and variants keep their full names (PRODUCT-LINE.md section 4 rule 12).

## 4. Size (decided: the parent sets the size, Decision D1)

Rule 9 says a component sets no width and no outer margin; its container decides both. A scene needs a size, because its children's percentages are of that size. So the size comes from outside the scene:

- The scene's width is its container's width. Its height is its width times the ratio.
- A group scene that must have its own size (a moon ring's radius, a planet's orbit) gets that size from the container that holds it: the Orbit item's content box (#341's rule: the space inside the ring of faces, `calc((var(--orbit-radius) - var(--item)) * 2)`).

This is what Marcos's "each group canvas has its own size" means, once rule 9 is applied. A size set on the scene itself would break rule 9 and is not allowed without his ruling (D1).

## 5. Stacking, order and the keyboard

- Front and back are DOM order. Moving a layer up or down in the editor moves its element in the DOM. The scene sets no `z-index`.
- Tab order is DOM order, so Tab goes from the back layer to the front one. This is the accepted constraint (Marcos, 2026-12-11): keyboard and screen reader order matches the visual order.
- A scene with a `label` is a named group (`role="group"`). Without a label it has no role, so it adds nothing to the reading order.
- Children keep their own accessible names. The scene adds none.

## 6. Responsive rules

- Positions are percentages of the scene, so the layout scales with the scene at 375, 768 and 1280 px.
- The scene's width comes from its container, so the same scene fits a sidebar, a card and a full-width section (rule 9).
- A child that is wider than the scene is limited by `max-width: 100%`. A child can still overflow at the edges (for example a `left` near 100% with a large `width`); the scene hides the overflow (`overflow: clip`). It is `clip`, not `hidden`, because `hidden` makes the scene a scroll container: a `.parallax` layer's `view()` timeline would then follow the scene instead of the page and never move (issue #1421). Setters must keep children inside the box.
- Nothing in the scene depends on a breakpoint. A layout that needs a different arrangement on phones is a different scene or a different pattern, not a media query in the component.

## 7. Orbit content slot (#341, the half that stays)

Orbit items already get a content slot in the #341 design (on Marcos's worktree, not committed, see the issue's Design section). This spec keeps that design and drops the rest of #341's nesting special case:

- Each Orbit item holds its face (the button on the ring) and an `.orbit-content` block that accepts any component, including a scene.
- The content shows upright in the centre when the item is picked. No counter-rotation.
- An outer Orbit never reads a nested Orbit's buttons (`core/orbit.js` uses `:scope >`).
- Content width: `calc((var(--orbit-radius) - var(--item)) * 2)`.

What this spec changes in #341's Design: nesting is no longer a special case. A nested Orbit is an Orbit inside a content slot, the same as any other component. The moon rings of the solar system pattern are scenes in an Orbit item's slot (section 9).

## 8. Accessibility

- Scene: no role unless it has a `label` (then `group`). Its children are the content of the page, read in DOM order.
- Orbit content: the item's face is the button; the content is the item's panel. Hidden content (`hidden` on the other items' content) is removed from the tab order.
- Axe must pass on every case at 375, 768 and 1280 px in light and dark.
- A layer that is only decoration (a planet's orbit line) is marked `aria-hidden="true"` by the component that draws it, not by the scene.

## 9. Which existing issues it replaces, supersedes or leaves alone

| Issue | What it is | Decision here |
|---|---|---|
| #341 Orbit nesting | Orbit items with content; the nesting special case | Content slot kept (section 7). Nesting special case dropped. Task 102 ships the slot and says `Closes #341`. |
| #352 Moons on the solar system planets (nested Orbits) | Moons as nested Orbits | Replaced: a moon ring is a scene in a planet's Orbit item content. Task 105 says `Closes #352`. |
| #353 Egg-shaped ring setting | Orbit ring shape | Not replaced. Its own issue. Marcos chose oval (2026-12-06); egg is parked. |
| #354 Parallax takes child items | Parallax layers with speed | Moot: Parallax is removed (2026-12-16, task 173). #354 is proposed for closing. |
| #191 Position: fixed or absolute, top, bottom, left, right | A general position utility | Not replaced. The scene positions only its own children, with its own custom properties. #191 stays open for Marcos to decide later. |
| #637 and #640 Scenery-paths (no render function) | Scenery paths have no case | Replaced: task 104 removes the Scenery component and scenery-paths and writes the scenes as scene patterns (task 105). #640 is a duplicate of #637 (the same text); under the duplicate rule the older one (#637) is the record and #640 closes with it. |
| Scenery component (`components/visuals/scenery.js`) | Layered scenery with its own layers | Replaced by the scene. Removed in task 104. |
| `core/ring.js` (ring helper, 2026-12-10) | Radial ring positions | Used by the scene Orbit items. Not changed by this spec. |

## 10. Patterns on the scene (marccent-patterns)

A pattern is an arrangement of the theme's components with nothing of its own (docs/PATTERNS.md). These land after the scene and the Orbit slot (tasks 101 and 102), in marccent-patterns (task 105):

- **Orbit clock** (`orbit-clock.html` on `claude/orbit-patterns`, commit d74f02a): hours, minutes and seconds as three stacked Orbits. Today it is stacked Orbits only (the 2026-12-01 exception). With the scene, the clock's centre panel is a scene layer: the time and date are children positioned at the centre. Rebuilt in task 105.
- **Solar system** (`solar-system.html`, same branch): the sun and planets are Orbit items; each planet with moons has its moon ring as a scene in its content slot. Rebuilt in task 105.
- **Atom** (`atom.html`, same branch): electron rings are Orbits; the nucleus is a scene layer at the centre. Rebuilt in task 105.
- **Scenery scenes**: none exist as patterns today. Task 104 lists the scenes that `components/visuals/scenery-paths.js` draws and writes each one as a scene pattern in task 105. The list is made from the file, not from this spec.

The 2026-12-01 exception said the clock, solar system and atom become stacked Orbits on `period` (PRODUCT-LINE.md section 9). That still holds for the Orbit part; the scene adds the layers that sit on top of it.

## 11. Test plan

Every task that changes the scene or its children runs all of these before it merges:

1. Unit: `node --test tests/unit/*.test.mjs` (the markup generator and the settings shape).
2. Cases page: `npm run cases` shows a scene case, a scene with three layers, a scene in an Orbit item, and a scene with `ratio` set to each of its three values.
3. Playwright at 375, 768 and 1280 px, light and dark: `tests/e2e/scene.spec.mjs`. Checks: a child with no edge set is centred; a child with `left 0, top 0` sits at the top-left corner of the scene; a child with `right 0, bottom 0` sits at the bottom-right corner; DOM order equals stacking order (the last child's box covers the first where they overlap); Tab order follows DOM order.
4. Axe: no violations on each scene case.
5. Chrome PASS on the head commit for the browser-checked tasks (AGENTS.md rule for browser-checked changes).
6. Adapters: none in this spec. The WordPress block, the html output and the django output get the scene after the theme release (WORKING.md rule 5), each in its own task.

## 12. Order of work

1. Task 101: scene core (markup, CSS, cases, e2e, axe). No JavaScript needed.
2. Task 102: Orbit content slot (#341's design, without the nesting special case). Depends on nothing; the moon scene needs both 101 and 102.
3. Task 103: the layer-list editor panel in the theme editor. Depends on the vanilla theme editors (task 076 merged).
4. Task 104: remove the Scenery component and scenery-paths; their cases and tests go with them. Depends on 101.
5. Marccent-patterns task 105: clock, solar system, atom and the scenery scenes on the scene. Depends on 101, 102 and 104.
6. After the theme release: the adapters (marccent-blocks: scene and Orbit content blocks; marccent-wp; marccent-content). Separate tasks, not in this spec.

## 13. Decisions

- D1 (decided 2026-12-11, Marcos, typed: "same as other components parent sets the size"): option (a). The scene takes its container's width and its height comes from its ratio. A group scene's size (a moon ring, a planet's orbit) comes from the parent that holds it, the same as any other component. PRODUCT-LINE.md rule 9 is unchanged. Option (b), a size setting on the scene, is rejected.
- D2 (decided 2026-12-11): the scene is worked on now (Marcos's typed message).
- D3 (decided 2026-12-11): front and back are DOM order; tab order follows it.
- D4 (decided 2026-12-11): the layer-list editor is a separate task (103) after the vanilla theme editors.
- D5 (decided 2026-12-12, SUPERSEDED the same day by D6 for scene children; kept as the record, Marcos, typed: "I don't want to add a width setting when there is the styles setting in there. same as with margin or padding"): a scene item has no width setting. A child is sized like any component: by its parent. A full-width layer (a ground or sky layer that spans the scene) is made by the user, with CSS (for example `width: 100%`) in the default block's styles or classes setting, the same as margin and padding. Task 107 is cancelled. The x and y placement still has no written exception to rule 5 (PRODUCT-LINE section 4.5, rule 5); that question is asked on 2026-12-12 and is not decided here.
- D6 (decided 2026-12-12, Marcos, typed: "okay acutally for scene children i do need to make some modifications, my bad, as a scene child it, gets top, bottom, left, right, width and height. since since this is most likely going to be a special section not the normal one, the rest do follow that pattern. for marccent-theme I want to avoid z index as mush as possible."): this reverses D5 for scene children. A scene child gets `top`, `bottom`, `left`, `right`, `width` and `height` as settings (data on SceneItem), because a scene is a special section, not the normal component case, and the other scene rules follow that pattern. Scope: scene children only. Every other component still gets its size from its parent (rule 9, unchanged elsewhere). Written exception to PRODUCT-LINE rule 9, for scene children only: a SceneItem sets its own width and height. Placement, decided the same day (Marcos, typed: "x and y would be more or less left and top. however i have seen cases where instead of using top and left. typical matrix layout, you might want to use bottom or right. say you want the element to always align to the bottom or the right."): `x` and `y` are not separate settings. Placement is the four edges, any of `top`, `bottom`, `left` and `right`. No edge set: the centre. One written exception covers both points: for scene children, `top`, `bottom`, `left`, `right`, `width` and `height` are data (inline custom properties), not classes, and a scene child sets its own width and height (rules 5 and 9, scene children only). Both edges on one axis with a size set: the CSS rule applies and the other edge is ignored (CSS 2.1 section 10.3.7 for left and right, section 10.6.4 for top and bottom, both in left-to-right writing). Task 107 shows that in a case. Units (decided 2026-12-12, Marcos, typed: "css lengths", after asking in chat whether a mix of percent and CSS lengths is possible; it is):  Each of the six settings takes a CSS length with one unit from an allow-list: `%`, `px`, `rem`, `em`, `vw`, `vh`, `cqi`, `cqb`. The editor shows `%` as the default. Anything else (a function, a keyword, free text) is rejected by the sanitizer; no arbitrary CSS in a setting (rule 5 and the "styles or classes" rule: styling beyond these units goes in the styles or classes setting). Layer order (decided 2026-12-12, Marcos, typed: "the order of the children is the other of front to back so first item goes to the back, bottom goes to the front, it would be nice if it happens without z-index"): the first child is at the back and the last child is at the front. This is plain DOM order, with no z-index: every `.scene-item` is `position: absolute` with `z-index: auto` and `isolation: isolate`. Positioned siblings with `z-index: auto` paint in DOM order, so the later child is on top. `isolation: isolate` makes each child its own stacking context, so a z-index inside a child (a menu, a tooltip) cannot escape and paint over a later sibling. Edge case, written down: a child that already makes a stacking context (a `transform` or `translate`, `opacity` below 1, a `filter`) keeps its DOM slot among its siblings, because such a context paints at its place in the tree, like `z-index: auto`. To be checked by task 107 on the cases page (not yet run) (`elementFromPoint` at an overlap returns the later child; a child with `opacity: .99` in the middle keeps its slot). Layer order is what the layer list in the theme editor changes (task 103).
- D7 (proposed 2026-12-12, not decided; wording corrected the same day): avoid z-index. Marcos, typed: "i would not say i dislike it, i think it is necessary in some cases. however once you start using it, it becomes an uphill battle where you have to keep using it to overwrite the side effects of the previous one. so if it is possible avoid it." Proposed rule: use z-index only when a layer is truly needed, and then only from a small named layer scale (tokens), so values never need to override each other; never add z-index just to fix a previous z-index. Proposed check: a warning or an allow-list in npm test, not a ban: a new z-index outside the layer tokens is flagged. The 32 current uses (about 14 negative, for hover fills and backgrounds; about 14 at 1000 and up, for menus, modals, toasts and sticky bars; 4 small positive) are the starting list for that scale. Scene: layer order is DOM order, no z-index. Asked as a decision card on 2026-12-12.

## 14. The scenery scenes (filled in by task 104)

Task 104 lists here each scene that `components/visuals/scenery-paths.js` draws (name, its paths, its layers) before it removes the Scenery component. Task 105 rebuilds each one as a scene pattern from this list. The scenery scenes, 29 of them, as `SCENERY` in `components/visuals/scenery-paths.js` drew them on master before this task. Each scene is one layer: its paths, by tone (base is the layer color, light and dark are washes, line is a stroke). The paths themselves are in the git history of that file (commit before this PR).

- `stars`: sky, no ground; 1 paths (base 1)
- `moon`: sky, no ground, clipped to its base; 3 paths (base 1, dark 1, light 1)
- `sun`: sky, no ground; 1 paths (base 1)
- `clouds`: sky, no ground, clipped to its base; 3 paths (base 1, light 1, dark 1)
- `birds`: sky, no ground; 1 paths (line 1)
- `mountains`: ground, clipped to its base; 4 paths (base 1, dark 2, light 1)
- `hills`: ground, clipped to its base; 3 paths (base 1, light 1, dark 1)
- `dunes`: ground, clipped to its base; 3 paths (base 1, light 1, dark 1)
- `canyon`: ground, clipped to its base; 4 paths (base 1, light 1, dark 2)
- `buttes`: ground, clipped to its base; 3 paths (base 1, light 1, dark 1)
- `forest`: ground; 132 paths (base 66, dark 65, light 1)
- `trees`: ground; 103 paths (base 35, dark 34, light 34)
- `city`: ground; 69 paths (base 23, light 23, dark 23)
- `waves`: ground, clipped to its base; 3 paths (base 1, dark 1, light 1)
- `surf`: ground, clipped to its base; 3 paths (base 1, dark 1, light 1)
- `palms`: ground; 16 paths (base 9, dark 7)
- `farm`: ground, clipped to its base; 7 paths (base 2, light 3, dark 2)
- `cliffs`: ground, clipped to its base; 3 paths (base 1, light 1, dark 1)
- `wisps`: sky, no ground; 1 paths (base 1)
- `balloons`: sky, no ground, clipped to its base; 3 paths (base 1, dark 1, light 1)
- `ranges`: ground, clipped to its base; 4 paths (base 1, light 2, dark 1)
- `treeline`: ground, clipped to its base; 3 paths (base 1, light 1, dark 1)
- `farcity`: ground, clipped to its base; 3 paths (base 1, light 1, dark 1)
- `mesas`: ground, clipped to its base; 3 paths (base 1, light 1, dark 1)
- `street`: ground, clipped to its base; 6 paths (base 2, dark 2, light 2)
- `meadow`: ground, clipped to its base; 3 paths (base 1, dark 1, light 1)
- `cactus`: ground, clipped to its base; 3 paths (base 1, dark 1, light 1)
- `beach`: ground, clipped to its base; 3 paths (base 1, dark 1, light 1)
- `rim`: ground, clipped to its base; 3 paths (base 1, dark 1, light 1)

