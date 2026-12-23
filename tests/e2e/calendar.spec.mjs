// The calendar component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
// This also covers the master calendar check of task 096 (issue #801): 375, 768 and 1280, light and dark, axe and console errors.
import { checkComponent } from "./support/check-component.mjs";

checkComponent("calendar");
