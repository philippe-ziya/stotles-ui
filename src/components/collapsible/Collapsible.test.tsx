import { renderSimpleUiComponent, screen } from "testing/test-utils";

import Collapsible from "./Collapsible";

describe("Collapsible", () => {
  const defaultProps = {
    title: "Test Title",
    children: <div>Test Content</div>,
  };

  describe("Rendering", () => {
    it("renders with a string title", () => {
      renderSimpleUiComponent(<Collapsible {...defaultProps} />);
      expect(screen.getByText("Test Title")).toBeInTheDocument();
    });
    it("renders with a custom element as title", () => {
      renderSimpleUiComponent(<Collapsible {...defaultProps} title={<h1>Custom Title</h1>} />);
      expect(screen.getByText("Custom Title")).toBeInTheDocument();
    });
    it("renders with subtitle when provided", () => {
      renderSimpleUiComponent(<Collapsible {...defaultProps} subtitle="Test Subtitle" />);
      expect(screen.getByText("Test Title")).toBeInTheDocument();
      expect(screen.getByText("Test Subtitle")).toBeInTheDocument();
    });

    it("does not render subtitle when not provided", () => {
      renderSimpleUiComponent(<Collapsible {...defaultProps} />);
      expect(screen.getByText("Test Title")).toBeInTheDocument();
      expect(screen.queryByText("Test Subtitle")).not.toBeInTheDocument();
    });

    it("renders content when defaultOpen is true", () => {
      renderSimpleUiComponent(<Collapsible {...defaultProps} defaultOpen />);
      expect(screen.getByText("Test Content")).toBeInTheDocument();
    });

    it("renders content when open prop is true", () => {
      renderSimpleUiComponent(<Collapsible {...defaultProps} open />);
      expect(screen.getByText("Test Content")).toBeInTheDocument();
    });
  });

  describe("Interactions", () => {
    it("opens and displays content when clicked", async () => {
      const { user } = renderSimpleUiComponent(<Collapsible {...defaultProps} />);
      const trigger = screen.getByRole("button", { name: /test title/i });
      await user.click(trigger);
      expect(screen.getByText("Test Content")).toBeInTheDocument();
    });

    it("closes and hides content when clicked again", async () => {
      const { user } = renderSimpleUiComponent(<Collapsible {...defaultProps} defaultOpen />);
      expect(screen.getByText("Test Content")).toBeInTheDocument();
      const trigger = screen.getByRole("button", { name: /test title/i });
      await user.click(trigger);
      expect(screen.queryByText("Test Content")).not.toBeInTheDocument();
    });

    it("does not open when disabled", async () => {
      const { user } = renderSimpleUiComponent(<Collapsible {...defaultProps} disabled />);
      const trigger = screen.getByRole("button", { name: /test title/i });
      await user.click(trigger);
      expect(screen.queryByText("Test Content")).not.toBeInTheDocument();
    });

    it("calls onOpenChange when clicked", async () => {
      const onOpenChange = jest.fn();
      const { user } = renderSimpleUiComponent(
        <Collapsible {...defaultProps} onOpenChange={onOpenChange} />,
      );
      const trigger = screen.getByRole("button", { name: /test title/i });
      await user.click(trigger);
      expect(onOpenChange).toHaveBeenCalledWith(true);
    });
  });

  describe("Accessibility", () => {
    it("has correct ARIA attributes when closed", () => {
      renderSimpleUiComponent(<Collapsible {...defaultProps} />);
      const trigger = screen.getByRole("button", { name: /test title/i });
      expect(trigger).toHaveAttribute("aria-expanded", "false");
      expect(trigger).toHaveAttribute("aria-controls");
    });

    it("has correct ARIA attributes when open", () => {
      renderSimpleUiComponent(<Collapsible {...defaultProps} defaultOpen />);
      const trigger = screen.getByRole("button", { name: /test title/i });
      expect(trigger).toHaveAttribute("aria-expanded", "true");
      expect(trigger).toHaveAttribute("aria-controls");
    });

    it("is keyboard accessible", async () => {
      const { user } = renderSimpleUiComponent(<Collapsible {...defaultProps} />);
      const trigger = screen.getByRole("button", { name: /test title/i });
      trigger.focus();
      await user.keyboard("{Enter}");
      expect(screen.getByText("Test Content")).toBeInTheDocument();
    });
  });

  describe("Controlled Mode", () => {
    it("respects the open prop in controlled mode", () => {
      renderSimpleUiComponent(<Collapsible {...defaultProps} open />);
      expect(screen.getByText("Test Content")).toBeInTheDocument();
    });

    it("respects the open prop changes", async () => {
      const onOpenChange = jest.fn();
      const { user } = renderSimpleUiComponent(
        <Collapsible {...defaultProps} open onOpenChange={onOpenChange} />,
      );
      expect(screen.getByText("Test Content")).toBeInTheDocument();
      const trigger = screen.getByRole("button", { name: /test title/i });
      await user.click(trigger);
      expect(onOpenChange).toHaveBeenCalledWith(false);
    });
  });
});
