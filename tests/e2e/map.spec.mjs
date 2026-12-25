// The map component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { checkComponent } from "./support/check-component.mjs";
import { checkTouchTargets } from "./support/touch-targets.mjs";

checkComponent("map");
checkTouchTargets("map", [ "a pin and an embed fallback", "pins, clustered" ]);
