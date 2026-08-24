import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { SkillsSection } from "./SkillsSection";


const tab = (name) => screen.getByRole("tab", { name });

describe("SkillsSection", () => {
  it("shows every skill under the default 'all' filter", () => {
    render(<SkillsSection />);

    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.getByText("NestJS")).toBeInTheDocument();
    expect(screen.getByText("MongoDB")).toBeInTheDocument();
    expect(screen.getByText("Git")).toBeInTheDocument();
  });

  it("narrows the grid to one category and marks that tab selected", async () => {
    const user = userEvent.setup();
    render(<SkillsSection />);

    await user.click(tab("backend"));

    expect(screen.getByText("NestJS")).toBeInTheDocument();
    expect(screen.queryByText("React")).not.toBeInTheDocument();
    expect(screen.queryByText("MongoDB")).not.toBeInTheDocument();

    expect(tab("backend")).toHaveAttribute("aria-selected", "true");
    expect(tab("all")).toHaveAttribute("aria-selected", "false");
  });

  it("restores the full grid when 'all' is selected again", async () => {
    const user = userEvent.setup();
    render(<SkillsSection />);

    await user.click(tab("databases"));
    expect(screen.queryByText("React")).not.toBeInTheDocument();

    await user.click(tab("all"));
    expect(screen.getByText("React")).toBeInTheDocument();
  });

  it("offers only the four requested categories plus 'all'", () => {
    render(<SkillsSection />);

    const names = screen.getAllByRole("tab").map((node) => node.textContent);
    expect(names).toEqual(["all", "frontend", "backend", "databases", "tools"]);
  });

  // A skill whose name has no matching SKILL_ICONS key renders a bare label
  // with an empty gap where the icon should be — and nothing else catches it.
  it("has an icon for every skill it renders", () => {
    const { container } = render(<SkillsSection />);

    const withoutIcon = [...container.querySelectorAll("[class*='rounded-xl']")]
      .filter((tile) => !tile.querySelector("svg"))
      .map((tile) => tile.textContent);

    expect(withoutIcon).toEqual([]);
  });
});
