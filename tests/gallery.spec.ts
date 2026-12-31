import { expect, test } from '@playwright/test';

test('keeps every artwork visible and aligned across screen sizes', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('main', { name: 'Pixel art gallery' })).toBeVisible();
  await expect(page.locator('.pixelArt')).toHaveCount(80);

  for (const width of [1280, 768, 375, 280]) {
    await page.setViewportSize({ width, height: 800 });
    const layout = await page.evaluate(() => {
      const artwork = Array.from(document.querySelectorAll('.pixelArt'));
      const problems: string[] = [];

      for (const item of artwork) {
        const bounds = item.getBoundingClientRect();
        const name = item.getAttribute('aria-label') ?? 'Unnamed artwork';
        if (bounds.width <= 0 || bounds.left < -0.5 || bounds.right > innerWidth + 0.5) {
          problems.push(`${name}: artwork overflows or has no width`);
        }

        for (const row of item.querySelectorAll('.wrapper')) {
          const pixel = row.firstElementChild;
          if (!pixel) continue;
          const pixelBounds = pixel.getBoundingClientRect();
          const rowBounds = row.getBoundingClientRect();
          if (
            pixelBounds.width <= 0 ||
            Math.abs(pixelBounds.width - pixelBounds.height) > 0.1 ||
            rowBounds.left < bounds.left - 0.5 ||
            rowBounds.right > bounds.right + 0.5
          ) {
            problems.push(`${name}: a row or pixel is misaligned`);
            break;
          }
        }
      }

      return { viewport: innerWidth, document: document.documentElement.scrollWidth, problems };
    });

    expect(layout.viewport).toBe(width);
    expect(layout.document).toBe(width);
    expect(layout.problems).toEqual([]);
  }

  for (const name of ['Mario Blooper', 'Mario Frog', 'Mario Raccoon', 'Mega Man', 'Banana Peel', 'Tri Force', 'Cloud', 'Controller', 'Poke Ball']) {
    await expect(page.getByRole('img', { name, exact: true })).toBeVisible();
  }

  const uncoloredPixels = await page.evaluate(() => {
    const classes = new Set<string>();
    for (const pixel of document.querySelectorAll('.wrapper > div')) {
      if (getComputedStyle(pixel).backgroundColor === 'rgba(0, 0, 0, 0)') {
        classes.add(pixel.className);
      }
    }
    return [...classes];
  });
  expect(uncoloredPixels).toEqual([]);
  await expect(page.locator('.kingHippo.wrapper > .kingHippo').first()).toHaveCSS('background-color', 'rgb(255, 156, 57)');
  await expect(page.locator('.genie.wrapper').first()).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
});
