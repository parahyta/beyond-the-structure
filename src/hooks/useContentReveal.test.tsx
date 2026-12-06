import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useContentReveal } from "./useContentReveal";

const observers: MockIntersectionObserver[] = [];

class MockIntersectionObserver {
  readonly observe = vi.fn<(element: Element) => void>();
  readonly disconnect = vi.fn();
  readonly rootMargin: string;

  private readonly callback: IntersectionObserverCallback;

  constructor(
    callback: IntersectionObserverCallback,
    options: IntersectionObserverInit = {},
  ) {
    this.callback = callback;
    this.rootMargin = options.rootMargin ?? "";

    observers.push(this);
  }

  emit(target: Element, isIntersecting: boolean) {
    const rect = target.getBoundingClientRect();

    this.callback(
      [
        {
          target,
          isIntersecting,
          intersectionRatio: isIntersecting ? 1 : 0,
          boundingClientRect: rect,
          intersectionRect: rect,
          rootBounds: null,
          time: 0,
        },
      ],
      this as unknown as IntersectionObserver,
    );
  }
}

const cancel = vi.fn();
const animate = vi.fn(() => ({ cancel }));

const originalAnimate = Object.getOwnPropertyDescriptor(
  Element.prototype,
  "animate",
);

const originalScrollY = Object.getOwnPropertyDescriptor(window, "scrollY");

let reducedMotion: EventTarget & { matches: boolean };

function scrollToY(y: number) {
  Object.defineProperty(window, "scrollY", {
    configurable: true,
    writable: true,
    value: y,
  });

  window.dispatchEvent(new Event("scroll"));
}

function getObserver(target: Element, kind: "entry" | "exit") {
  const observer = observers.find(
    (item) =>
      (kind === "exit"
        ? item.rootMargin === "64px 0px 64px 0px"
        : item.rootMargin !== "64px 0px 64px 0px") &&
      item.observe.mock.calls.some(([element]) => element === target),
  );

  if (!observer) {
    throw new Error(`Missing ${kind} observer`);
  }

  return observer;
}

function Fixture() {
  useContentReveal();

  return (
    <main>
      <div className="narrative">
        <p className="summary-text">Professional summary</p>

        <article className="experience-entry">
          <h3>Professional experience</h3>
          <p>Project period</p>
          <p>Project role</p>
          <p>Project responsibilities</p>
          <button type="button">Read more</button>
        </article>
      </div>
    </main>
  );
}

beforeEach(() => {
  observers.length = 0;

  animate.mockClear();
  cancel.mockClear();

  reducedMotion = Object.assign(new EventTarget(), {
    matches: false,
  });

  vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);

  vi.stubGlobal("ResizeObserver", undefined);

  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => reducedMotion),
  );

  Object.defineProperty(Element.prototype, "animate", {
    configurable: true,
    writable: true,
    value: animate,
  });

  scrollToY(0);
});

afterEach(() => {
  cleanup();

  vi.unstubAllGlobals();

  if (originalAnimate) {
    Object.defineProperty(Element.prototype, "animate", originalAnimate);
  } else {
    Reflect.deleteProperty(Element.prototype, "animate");
  }

  if (originalScrollY) {
    Object.defineProperty(window, "scrollY", originalScrollY);
  } else {
    Reflect.deleteProperty(window, "scrollY");
  }
});

describe("useContentReveal", () => {
  it("reveals content from below when scrolling down", () => {
    render(<Fixture />);

    const target = screen.getByText("Professional summary");
    const observer = getObserver(target, "entry");

    scrollToY(100);
    observer.emit(target, true);

    expect(animate).toHaveBeenCalledWith(
      [
        {
          opacity: 0.3,
          transform: "translateY(32px)",
        },
        {
          opacity: 1,
          transform: "translateY(0)",
        },
      ],
      expect.objectContaining({
        duration: 1200,
        delay: 0,
        easing: "cubic-bezier(.25,.46,.45,.94)",
      }),
    );

    observer.emit(target, true);

    expect(animate).toHaveBeenCalledTimes(1);
  });

  it("replays from above after exiting and scrolling up", () => {
    render(<Fixture />);

    const target = screen.getByText("Professional summary");
    const entry = getObserver(target, "entry");
    const exit = getObserver(target, "exit");

    scrollToY(100);
    entry.emit(target, true);

    scrollToY(500);
    exit.emit(target, false);

    expect(cancel).toHaveBeenCalled();

    scrollToY(200);
    entry.emit(target, true);

    expect(animate).toHaveBeenCalledTimes(2);

    expect(animate).toHaveBeenLastCalledWith(
      [
        {
          opacity: 0.3,
          transform: "translateY(-32px)",
        },
        {
          opacity: 1,
          transform: "translateY(0)",
        },
      ],
      expect.objectContaining({
        duration: 1200,
      }),
    );
  });

  it("staggers related elements with a bounded delay", () => {
    render(<Fixture />);

    const target = screen.getByRole("article");

    getObserver(target, "entry").emit(target, true);

    const delays = [0, 100, 200, 300, 300];

    expect(animate).toHaveBeenCalledTimes(delays.length);

    delays.forEach((delay, index) => {
      expect(animate).toHaveBeenNthCalledWith(
        index + 1,
        expect.any(Array),
        expect.objectContaining({
          duration: 1200,
          delay,
        }),
      );
    });
  });

  it("does not animate when reduced motion is enabled", () => {
    reducedMotion.matches = true;

    render(<Fixture />);

    const target = screen.getByText("Professional summary");

    getObserver(target, "entry").emit(target, true);

    expect(animate).not.toHaveBeenCalled();
    expect(target).toBeVisible();
  });

  it("cancels animations when motion preferences change", () => {
    render(<Fixture />);

    const target = screen.getByText("Professional summary");

    getObserver(target, "entry").emit(target, true);

    expect(animate).toHaveBeenCalled();

    reducedMotion.matches = true;
    reducedMotion.dispatchEvent(new Event("change"));

    expect(cancel).toHaveBeenCalled();
  });

  it("cancels animations when keyboard focus enters content", () => {
    render(<Fixture />);

    const target = screen.getByRole("article");

    getObserver(target, "entry").emit(target, true);

    const button = screen.getByRole("button", {
      name: "Read more",
    });

    button.focus();

    expect(button).toHaveFocus();
    expect(cancel).toHaveBeenCalled();
  });

  it("disconnects observers and cancels animations on unmount", () => {
    const { unmount } = render(<Fixture />);

    const target = screen.getByText("Professional summary");

    getObserver(target, "entry").emit(target, true);

    unmount();

    for (const observer of observers) {
      expect(observer.disconnect).toHaveBeenCalled();
    }

    expect(cancel).toHaveBeenCalled();
  });
});
