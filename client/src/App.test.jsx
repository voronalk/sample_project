

import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";
import { describe, it, expect, vi } from "vitest";

vi.mock("./api/client", () => ({
  __esModule: true,
  default: vi.fn(() => Promise.resolve({ data: { user: null } })),
}));

describe("App", () => {
  it("renders 'Start Learning for Free' button", async () => {
    render(<App />);
    expect(await screen.findByText(/Start Learning for Free/i)).to.exist;
  });
});
