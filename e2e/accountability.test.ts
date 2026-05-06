import { test, expect } from '@playwright/test';

test.describe('Accountability Agent E2E', () => {
  test('should load the dashboard and show the streak', async ({ page }) => {
    // 1. Navigate to the app
    await page.goto('http://localhost:3000');

    // 2. Verify header and user
    await expect(page.locator('h1')).toContainText('Accountability Agent');
    await expect(page.locator('header p')).toContainText('Tracking progress for moe_123');

    // 3. Verify streak display (should be 4 based on previous sync)
    const streakValue = page.locator('.stat-value');
    await expect(streakValue).toContainText('Days');
    
    // 4. Click Sync Now
    const syncBtn = page.locator('.sync-btn');
    await syncBtn.click();

    // 5. Verify activities are loaded
    const activityCards = page.locator('.activity-card');
    await expect(activityCards.first()).toBeVisible();
    const count = await activityCards.count();
    expect(count).toBeGreaterThan(0);
  });
});
