// The solar-system case: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("solarSystem");

// Each planet (Mercury included) names itself and its fact in the hub when picked: the same words as the case's planets.
const PLANETS = [
  [ 'Mercury', 'The smallest planet, and the closest to the Sun.' ],
  [ 'Venus', 'The hottest planet: its thick clouds trap the heat.' ],
  [ 'Earth', 'Home: the only planet known to have life.' ],
  [ 'Mars', 'The red planet, home of the tallest volcano known.' ],
  [ 'Jupiter', 'The biggest planet: over a thousand Earths would fit inside.' ],
  [ 'Saturn', 'Its rings are ice and rock, most of them smaller than a house.' ],
  [ 'Uranus', 'It spins on its side, rolling round the Sun.' ],
  [ 'Neptune', 'The windiest planet: storms faster than the speed of sound.' ],
];

test('[test] solar system: every planet, Mercury included, names itself and its fact in the hub', async ({ page }) => {
  await page.goto('/#solarSystem');
  const system = page.locator('section[id="solarSystem"] [data-component="orbit"]').first();
  const planets = system.locator('[data-component="orbit-item"] button');
  await expect(planets).toHaveCount(PLANETS.length);
  for (const [ index, [ name, fact ] ] of PLANETS.entries()) {
    await planets.nth(index).click();
    await expect(planets.nth(index)).toHaveAttribute('aria-pressed', 'true');
    await expect(system.locator('[aria-live] strong')).toHaveText(name);
    await expect(system.locator('[aria-live] p')).toHaveText(fact);
  }
});
