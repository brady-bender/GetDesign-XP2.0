import { test, expect } from '@playwright/test';

test('Verify Add Type and Configurator Channels', async ({ page }) => {
    // 1. Visit the app
    await page.goto('http://localhost:3000');
    await page.waitForTimeout(1000);

    // ------------------------------------------------------------------------------------------------
    // PART A: Verify "Add Type" fix in Admin
    // ------------------------------------------------------------------------------------------------

    // Click "Admin" navigation
    await page.getByRole('button', { name: /admin/i }).click();
    await page.waitForTimeout(500);

    // Navigate to Fabrics tab
    await page.getByRole('button', { name: /fabrics/i }).click();
    await page.waitForTimeout(500);

    // Click the new "Add Type" button (which toggles inline input)
    await page.getByRole('button', { name: /add type/i }).click();
    await page.waitForTimeout(500);

    // The inline input should be focused. Type a new category name.
    await page.getByPlaceholder('Type Name...').fill('Opaque Woods');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(500);

    // Verify the new Fabric Catalog section was added globally
    // The input containing the category name is what we look for
    await expect(page.locator('input[value="Opaque Woods"]')).toBeVisible();

    // ------------------------------------------------------------------------------------------------
    // PART B: Verify Side/Sill Channels in Configurator
    // ------------------------------------------------------------------------------------------------

    // Return to Builder
    await page.getByRole('button', { name: /builder/i }).click();
    await page.waitForTimeout(500);

    // Note Initial Price is $0 since Active Schedule is empty
    const initialScheduleText = await page.getByText(/No Items in Active Schedule/i).isVisible();
    expect(initialScheduleText).toBeTruthy();

    // In the Configurator sub-panel, find the new Checkboxes
    const sideChannelsCheckbox = page.getByText('Side Channels');
    const sillChannelCheckbox = page.getByText('Sill Channel');

    // Ensure they exist
    await expect(sideChannelsCheckbox).toBeVisible();
    await expect(sillChannelCheckbox).toBeVisible();

    // Toggle them both ON
    await sideChannelsCheckbox.click();
    await page.waitForTimeout(200);
    await sillChannelCheckbox.click();
    await page.waitForTimeout(500);

    // Add the shade to the Schedule
    await page.getByRole('button', { name: /add to schedule/i }).click();
    await page.waitForTimeout(1000);

    // Verify the schedule table now shows the Badges
    await expect(page.getByText('Side Ch')).toBeVisible();
    await expect(page.getByText('Sill Ch')).toBeVisible();

    console.log('Test Passed: Add Type inline input works, and Side/Sill config checkboxes generate line items properly.');
});
