// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Button } from "./Button";

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

async function render(button: React.ReactNode) {
  await act(async () => root.render(button));
  const control = container.querySelector("button")!;
  return {
    control,
    surface: control.querySelector("span.relative") ?? control,
  };
}

describe("Button sizing and semantic variants", () => {
  it("supports the stable size scale", async () => {
    const small = await render(<Button size="small">Small</Button>);
    expect(small.surface.className).toContain("min-h-9");

    const medium = await render(<Button size="medium">Medium</Button>);
    expect(medium.surface.className).toContain("min-h-11");

    const large = await render(<Button size="large">Large</Button>);
    expect(large.surface.className).toContain("min-h-[3.25rem]");

    const secondary = await render(
      <Button variant="secondary" size="medium">
        Secondary
      </Button>,
    );
    expect(secondary.control.className).toContain("min-h-11");
  });

  it("supports semantic destructive actions without removing danger compatibility", async () => {
    const destructive = await render(<Button variant="destructive">Delete</Button>);
    expect(destructive.surface.className).toContain("bg-danger");

    const legacy = await render(<Button variant="danger">Delete</Button>);
    expect(legacy.surface.className).toContain("bg-danger");
  });

  it("supports full-width, full-height, and square icon controls", async () => {
    const full = await render(
      <Button fullWidth fullHeight>
        Continue
      </Button>,
    );
    expect(full.control.className).toContain("w-full");
    expect(full.surface.className).toContain("h-full");

    const icon = await render(
      <Button variant="icon" size="medium" aria-label="Close">
        ×
      </Button>,
    );
    expect(icon.control.className).toContain("size-11");
  });
});
