import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { App } from "@/app/App";

test("renders the main heading in the main landmark", () => {
  render(<App />);

  expect(
    within(screen.getByRole("main")).getByRole("heading", {
      level: 1,
      name: "Beyond The Structure",
    }),
  ).toBeVisible();
});
