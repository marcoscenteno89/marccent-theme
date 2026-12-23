// The blur component (Goo, renamed): each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test } from "@playwright/test";
import { checkComponent } from "./support/check-component.mjs";

// The cases page is heavy: each case runs the axe scan and screenshot, so allow 120 s per case on a loaded machine.
test.setTimeout(120000);
checkComponent("blur");
