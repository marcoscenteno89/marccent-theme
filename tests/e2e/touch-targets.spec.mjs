// The 44 px touch-target check at 375 px for the six named cases of issue #1325 (menu, sidebar, map, linkPreview).
// Each case also runs inside its component's own spec; this file runs only these six, in the phone project.
import { checkTouchTargets } from "./support/touch-targets.mjs";

checkTouchTargets("menu", [ "links and a dropdown", "a mega dropdown: two columns of icon, name and a line" ]);
checkTouchTargets("sidebar", [ "a brand and links, one with a dropdown" ]);
checkTouchTargets("map", [ "a pin and an embed fallback", "pins, clustered" ]);
checkTouchTargets("linkPreview", [ "a link with a preview" ]);
