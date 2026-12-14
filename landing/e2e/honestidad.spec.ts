import { test, expect } from "@playwright/test";

// La maestría fue un semestre cursado (2026-1) y el grado de Telemática es en febrero de 2027.
// La página lo dijo mal durante meses («en curso»): esta prueba impide que vuelva a decirlo.
test("formación: ni maestría en curso ni título conferido", async ({ page }) => {
  await page.goto("/");
  const texto = (await page.locator("body").innerText()).replace(/\s+/g, " ");

  expect(texto).not.toMatch(/maestr[íi]a[^.]{0,60}en curso/i);
  expect(texto).not.toMatch(/curso ah[íi] mismo la maestr[íi]a/i);
  expect(texto).not.toMatch(/mag[íi]ster|ingeniero titulado/i);

  expect(texto).toMatch(/un semestre/i);
  expect(texto).toMatch(/grado en tr[áa]mite|en proceso de grado/i);
});
