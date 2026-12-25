// The sidebar component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { checkComponent } from "./support/check-component.mjs";
import { checkTouchTargets } from "./support/touch-targets.mjs";

checkComponent("sidebar");
checkTouchTargets("sidebar", [ "a brand and links, one with a dropdown" ]);
