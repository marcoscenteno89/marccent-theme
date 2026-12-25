// The 44 px touch-target check at 375 px for the named cases of issues #1325 (menu, sidebar, map, linkPreview) and
// #1327 (rating, tagInput, fileDrop: their hidden inputs are measured by their labels or stars, rule 16).
// Each case also runs inside its component's own spec; this file runs only these named cases, in the phone project.
import { checkTouchTargets } from "./support/touch-targets.mjs";

checkTouchTargets("menu", [ "links and a dropdown", "a mega dropdown: two columns of icon, name and a line" ]);
checkTouchTargets("sidebar", [ "a brand and links, one with a dropdown" ]);
checkTouchTargets("map", [ "a pin and an embed fallback", "pins, clustered" ]);
checkTouchTargets("linkPreview", [ "a link with a preview" ]);
checkTouchTargets("rating", [ "five stars" ]);
checkTouchTargets("tagInput", [ "with suggestions, two at most" ]);
checkTouchTargets("fileDrop", [ "images, several" ]);
