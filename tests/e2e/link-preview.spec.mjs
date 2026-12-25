// The linkPreview component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { checkComponent } from "./support/check-component.mjs";
import { checkTouchTargets } from "./support/touch-targets.mjs";

checkComponent("linkPreview");
checkTouchTargets("linkPreview", [ "a link with a preview" ]);
