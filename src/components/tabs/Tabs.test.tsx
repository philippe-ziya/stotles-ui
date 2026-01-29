import { renderSimpleUiComponent, screen } from "testing/test-utils";

import Tabs from "./Tabs";

const mockItems = [
  { key: "tab1", label: "Tab 1", children: "Content 1" },
  { key: "tab2", label: "Tab 2", children: "Content 2" },
  { key: "tab3", label: "Tab 3", children: "Content 3", disabled: true },
];

describe("Tabs", () => {
  describe("Rendering", () => {
    it("renders tabs with labels", () => {
      renderSimpleUiComponent(<Tabs items={mockItems} defaultValue="tab1" />);
      expect(screen.getByText("Tab 1")).toBeInTheDocument();
      expect(screen.getByText("Tab 2")).toBeInTheDocument();
      expect(screen.getByText("Tab 3")).toBeInTheDocument();
    });

    it("shows content for the active tab", () => {
      renderSimpleUiComponent(<Tabs items={mockItems} defaultValue="tab1" />);
      expect(screen.getByText("Content 1")).toBeInTheDocument();
      expect(screen.queryByText("Content 2")).not.toBeInTheDocument();
    });

    it("renders with icons and badges", () => {
      const itemsWithIcons = [
        { key: "tab1", label: "Tab 1", icon: "infoCircle" as const, children: "Content 1" },
        { key: "tab2", label: "Tab 2", badge: "3", children: "Content 2" },
      ];

      renderSimpleUiComponent(<Tabs items={itemsWithIcons} defaultValue="tab1" />);
      expect(screen.getByText("Tab 1")).toBeInTheDocument();
      expect(screen.getByText("Tab 2")).toBeInTheDocument();
      expect(screen.getByText("3")).toBeInTheDocument();
    });

    it("renders with secondary variant", () => {
      renderSimpleUiComponent(<Tabs items={mockItems} defaultValue="tab1" variant="secondary" />);
      const tabsList = screen.getByRole("tablist");
      expect(tabsList).toBeInTheDocument();
    });
  });

  describe("Interactions", () => {
    it("switches content when clicking a tab", async () => {
      const { user } = renderSimpleUiComponent(<Tabs items={mockItems} defaultValue="tab1" />);
      await user.click(screen.getByText("Tab 2"));
      expect(screen.getByText("Content 2")).toBeInTheDocument();
      expect(screen.queryByText("Content 1")).not.toBeInTheDocument();
    });

    it("disables interaction with disabled tabs", async () => {
      const { user } = renderSimpleUiComponent(<Tabs items={mockItems} defaultValue="tab1" />);
      const disabledTab = screen.getByText("Tab 3");
      await user.click(disabledTab);
      expect(screen.getByText("Content 1")).toBeInTheDocument();
      expect(screen.queryByText("Content 3")).not.toBeInTheDocument();
    });

    it("calls onChange when tab is clicked", async () => {
      const handleChange = jest.fn();
      const { user } = renderSimpleUiComponent(
        <Tabs items={mockItems} defaultValue="tab1" onChange={handleChange} />,
      );
      await user.click(screen.getByText("Tab 2"));
      expect(handleChange).toHaveBeenCalledWith("tab2");
    });
  });

  describe("Accessibility", () => {
    it("supports keyboard navigation", async () => {
      const { user } = renderSimpleUiComponent(<Tabs items={mockItems} defaultValue="tab1" />);
      const tab1 = screen.getByRole("tab", { name: "Tab 1" });
      tab1.focus();

      // Press right arrow
      await user.keyboard("{ArrowRight}");
      expect(screen.getByRole("tab", { name: "Tab 2" })).toHaveFocus();

      // Press left arrow
      await user.keyboard("{ArrowLeft}");
      expect(screen.getByRole("tab", { name: "Tab 1" })).toHaveFocus();
    });

    it("handles RTL direction", () => {
      renderSimpleUiComponent(<Tabs items={mockItems} defaultValue="tab1" dir="rtl" />);
      const root = screen.getByRole("tablist").parentElement;
      expect(root).toHaveAttribute("dir", "rtl");
    });
  });

  describe("Layout", () => {
    it("renders with full width tabs", () => {
      renderSimpleUiComponent(<Tabs items={mockItems} defaultValue="tab1" fullWidth />);
      const tabsList = screen.getByRole("tablist");
      const tabs = screen.getAllByRole("tab");

      // Check tab list styles
      expect(tabsList).toHaveStyle({ gap: "0" });
      expect(tabsList).toHaveStyle({ width: "100%" });

      // Check individual tab styles
      tabs.forEach((tab) => {
        expect(tab).toHaveStyle({ flex: "1" });
        expect(tab).toHaveStyle({ minWidth: "0" });
      });
    });

    it("renders with non-full width tabs", () => {
      renderSimpleUiComponent(<Tabs items={mockItems} defaultValue="tab1" />);
      const tabsList = screen.getByRole("tablist");
      const tabs = screen.getAllByRole("tab");

      // Check tab list styles
      expect(tabsList).toHaveStyle({ gap: "32px" });
      expect(tabsList).toHaveStyle({ width: "100%" });

      // Check individual tab styles
      tabs.forEach((tab) => {
        expect(tab).toHaveStyle({ flex: "0 0 auto" });
        expect(tab).toHaveStyle({ minWidth: "85px" });
      });
    });
  });
});
