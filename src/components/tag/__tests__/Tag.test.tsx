import React from "react";
import userEvent from "@testing-library/user-event";
import { renderSimpleUiComponent, screen } from "testing/test-utils";

import Tag from "../Tag";

// ResizeObserver mock
class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

beforeAll(() => {
  window.ResizeObserver = ResizeObserverMock;
});

describe("Tag Component", () => {
  test("renders label correctly", () => {
    renderSimpleUiComponent(<Tag label="Test Tag" />);
    const labelElement = screen.getByText("Test Tag");
    expect(labelElement).toBeInTheDocument();
  });

  test("renders icon correctly", () => {
    const icon = <span data-testid="icon">Icon</span>;
    renderSimpleUiComponent(<Tag icon={icon} />);
    const iconElement = screen.getByTestId("icon");
    expect(iconElement).toBeInTheDocument();
    expect(iconElement).toHaveTextContent("Icon");
  });

  test("renders loading state when isLoading is true", () => {
    renderSimpleUiComponent(<Tag isLoading />);
    const loadingElement = screen.getByRole("status");
    expect(loadingElement).toBeInTheDocument();
    expect(loadingElement).toHaveClass("loadingContainer");
  });

  test("applies the correct variant class", () => {
    renderSimpleUiComponent(<Tag variant="success" label="Success Tag" />);
    const container = screen.getByText("Success Tag").closest("div");
    expect(container).toHaveClass("success");
  });

  test("handles onClick when container is clickable", async () => {
    const handleClick = jest.fn();
    renderSimpleUiComponent(
      <Tag label="Clickable Tag" onClick={handleClick} isContainerClickable />,
    );
    const container = screen.getByText("Clickable Tag").closest("div");
    if (container) {
      await userEvent.click(container);
    }
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test("handles onClick when icon is clicked and isContainerClickable is false", async () => {
    const handleClick = jest.fn();
    const icon = <span data-testid="icon">Icon</span>;
    renderSimpleUiComponent(
      <Tag
        label="Icon Clickable Tag"
        icon={icon}
        onClick={handleClick}
        isContainerClickable={false}
      />,
    );
    const iconElement = screen.getByTestId("icon");
    await userEvent.click(iconElement);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test("does not call onClick when container is disabled", async () => {
    const handleClick = jest.fn();
    renderSimpleUiComponent(
      <Tag label="Disabled Tag" onClick={handleClick} isContainerClickable disabled />,
    );
    const container = screen.queryByRole("button");
    if (container) {
      await userEvent.click(container);
    }
    expect(handleClick).not.toHaveBeenCalled();
  });

  test("does not call onClick when icon is clicked and tag is disabled", async () => {
    const handleClick = jest.fn();
    const icon = <span data-testid="icon">Icon</span>;
    renderSimpleUiComponent(
      <Tag
        label="Disabled Icon Tag"
        icon={icon}
        onClick={handleClick}
        isContainerClickable={false}
        disabled
      />,
    );
    const iconElement = screen.getByTestId("icon");
    await userEvent.click(iconElement);
    expect(handleClick).not.toHaveBeenCalled();
  });

  test("sets appropriate aria-labels", () => {
    renderSimpleUiComponent(
      <Tag label="Accessible Tag" icon={<span>Icon</span>} ariaLabel="custom-tag" />,
    );
    const container = screen.getByLabelText("custom-tag-container");
    expect(container).toBeInTheDocument();

    const label = screen.getByLabelText("custom-tag-label");
    expect(label).toBeInTheDocument();

    const action = screen.getByLabelText("custom-tag-action");
    expect(action).toBeInTheDocument();
  });

  test("renders without optional props", () => {
    renderSimpleUiComponent(<Tag />);
    const container = screen.queryByRole("button");
    expect(container).not.toBeInTheDocument();
  });
});
