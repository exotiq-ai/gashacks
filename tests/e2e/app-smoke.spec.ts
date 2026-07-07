import { expect, test } from "@playwright/test";

test("renders calculator without browser errors", async ({ page }) => {
  const errors: string[] = [];

  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });

  await page.goto("/");

  await expect(page).toHaveTitle("Gas Hacks");
  await expect(page.getByText("Performance fuel optimization")).toBeVisible();
  await expect(page.getByText("Vehicle Make")).toBeVisible();
  await expect(page.getByText(/Something went wrong|Application error|Invalid URL/i)).toHaveCount(0);

  expect(errors).toEqual([]);
});

test("accepts the safety disclaimer", async ({ page }) => {
  await page.goto("/");

  const accept = page.getByRole("button", { name: "I Understand and Accept" });
  await expect(accept).toBeVisible();
  await accept.click();

  await expect(accept).toHaveCount(0);
});
