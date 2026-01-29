import { renderSimpleUiComponent, screen } from "testing/test-utils";

import ActionToast from "./ActionToast";

describe("ActionToast", () => {
  const defaultProps = {
    title: "Test Toast",
    subtitle: "This is a test toast message",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders with all required props", () => {
    renderSimpleUiComponent(<ActionToast {...defaultProps} />);

    expect(screen.getByText("Test Toast")).toBeInTheDocument();
    expect(screen.getByText("This is a test toast message")).toBeInTheDocument();
  });

  it("renders with custom icon", () => {
    renderSimpleUiComponent(<ActionToast {...defaultProps} icon={{ icon: "checkCircle" }} />);

    expect(screen.getByText("Test Toast")).toBeInTheDocument();
  });

  it("renders with custom content", () => {
    const customContent = <div>Custom Content</div>;
    renderSimpleUiComponent(<ActionToast {...defaultProps} customContent={customContent} />);

    expect(screen.getByText("Custom Content")).toBeInTheDocument();
  });

  it("renders with primary action", async () => {
    const primaryAction = {
      label: "Primary",
      onClick: jest.fn(),
    };
    const { user } = renderSimpleUiComponent(
      <ActionToast {...defaultProps} primaryAction={primaryAction} />,
    );

    const primaryButton = screen.getByRole("button", { name: /primary/i });
    await user.click(primaryButton);

    expect(primaryAction.onClick).toHaveBeenCalledTimes(1);
  });

  it("renders with secondary action", async () => {
    const secondaryAction = {
      label: "Secondary",
      onClick: jest.fn(),
    };
    const { user } = renderSimpleUiComponent(
      <ActionToast {...defaultProps} secondaryAction={secondaryAction} />,
    );

    const secondaryButton = screen.getByRole("button", { name: /secondary/i });
    await user.click(secondaryButton);

    expect(secondaryAction.onClick).toHaveBeenCalledTimes(1);
  });

  it("renders with both primary and secondary actions", async () => {
    const primaryAction = {
      label: "Primary",
      onClick: jest.fn(),
    };
    const secondaryAction = {
      label: "Secondary",
      onClick: jest.fn(),
    };
    const { user } = renderSimpleUiComponent(
      <ActionToast
        {...defaultProps}
        primaryAction={primaryAction}
        secondaryAction={secondaryAction}
      />,
    );

    const primaryButton = screen.getByRole("button", { name: /primary/i });
    const secondaryButton = screen.getByRole("button", { name: /secondary/i });

    await user.click(primaryButton);
    await user.click(secondaryButton);

    expect(primaryAction.onClick).toHaveBeenCalledTimes(1);
    expect(secondaryAction.onClick).toHaveBeenCalledTimes(1);
  });
});
