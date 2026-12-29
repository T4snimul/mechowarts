// @vitest-environment jsdom
import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

afterEach(cleanup);

for (const [orientation, key] of [
  ["horizontal", "{ArrowRight}"],
  ["vertical", "{ArrowDown}"],
] as const)
  it(`moves between ${orientation} tabs with the arrow keys`, async () => {
    const user = userEvent.setup();
    render(
      <Tabs defaultValue="slides" orientation={orientation}>
        <TabsList aria-label="Materials">
          <TabsTrigger value="slides">Slides</TabsTrigger>
          <TabsTrigger value="books">Books</TabsTrigger>
        </TabsList>
        <TabsContent value="slides">All slides</TabsContent>
        <TabsContent value="books">All books</TabsContent>
      </Tabs>,
    );
    await user.click(screen.getByRole("tab", { name: "Slides" }));
    await user.keyboard(key);
    expect(
      screen.getByRole("tab", { name: "Books" }).getAttribute("aria-selected"),
    ).toBe("true");
    expect(screen.getByRole("tabpanel").textContent).toBe("All books");
  });
