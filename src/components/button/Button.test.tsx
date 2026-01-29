import { renderSimpleUiComponent, screen } from "testing/test-utils";

import Button, { checkIfPlainText } from "./Button";

describe("Button", () => {
  const originalLocation = window.location as Location & string;
  const location = new URL("http://localhost");
  const mockLocation = location as unknown as Location & string;
  mockLocation.assign = jest.fn();

  beforeEach(() => {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore for testing only. Need to override JSDom's window.location
    delete window.location;
    window.location = mockLocation;

    window.location.href = "http://localhost";
  });

  afterEach(() => {
    window.location = originalLocation;
  });

  it("cannot use mutually exclusive props", () => {
    // @ts-expect-error can't have a button with a href
    renderSimpleUiComponent(<Button as="button" href="/test" />);
    // @ts-expect-error can't have a button (via default as) with a href
    renderSimpleUiComponent(<Button href="/test" />);

    // @ts-expect-error can't have a link with a type
    renderSimpleUiComponent(<Button as="a" type="button" />);
  });
  it("require minimum props per type", () => {
    // @ts-expect-error missing href which is required for a link
    renderSimpleUiComponent(<Button as="a" />);
    renderSimpleUiComponent(<Button as="a" href="/test" />); // Should not error

    renderSimpleUiComponent(<Button />); // Should not error
    renderSimpleUiComponent(<Button as="button" />); // Should not error
  });
  it("optional props don't error", () => {
    renderSimpleUiComponent(<Button as="a" href="/test" onClick={() => {}} target="_blank" />);

    renderSimpleUiComponent(<Button type="button" onClick={() => {}} disabled />);
  });
  it("should render a disabled button when loading is set to true", async () => {
    const onClick = jest.fn();

    const { user } = renderSimpleUiComponent(
      <Button as="button" loading={true} onClick={onClick}>
        Click here
      </Button>,
    );

    const button = screen.getByRole("button");

    expect(button).toHaveAttribute("disabled");

    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
  it("should not trigger the onClick when button is disabled", async () => {
    const onClick = jest.fn();

    const { user } = renderSimpleUiComponent(
      <Button as="button" onClick={onClick} disabled={true}>
        Click here
      </Button>,
    );

    await user.click(screen.getByText("Click here"));
    expect(onClick).not.toHaveBeenCalled();
  });
  it("should not trigger the onClick or navigate when link button is disabled", async () => {
    const onClick = jest.fn();

    const { user } = renderSimpleUiComponent(
      <Button as="a" href="/" onClick={onClick} disabled={true}>
        Click here
      </Button>,
    );

    const linkButton = screen.getByRole("link");

    expect(linkButton).toHaveAttribute("aria-disabled", "true");

    await user.click(linkButton);
    expect(onClick).not.toHaveBeenCalled();

    // Check that no navigation occurred
    expect(mockLocation.assign).not.toHaveBeenCalled();
  });
});

describe("checkIfPlainText", () => {
  it("returns true for plain text children", () => {
    expect(checkIfPlainText("Hello")).toBe(true);
    expect(checkIfPlainText(["Hello", "World"])).toBe(true);
    expect(checkIfPlainText(0)).toBe(true);
    expect(checkIfPlainText(123)).toBe(true);
    expect(checkIfPlainText([1, 2, 3])).toBe(true);
    expect(checkIfPlainText(["Hello", 0, 123, "World"])).toBe(true);
  });

  it("returns false for non-plain text children", () => {
    expect(checkIfPlainText("")).toBe(false); // Decided to treat empty string as non-plain text
    expect(checkIfPlainText(["", ""])).toBe(false);
    expect(checkIfPlainText(<span>Test</span>)).toBe(false);
    expect(checkIfPlainText(null)).toBe(false);
    expect(checkIfPlainText(undefined)).toBe(false);
    expect(checkIfPlainText([null, undefined, ""])).toBe(false);
    expect(
      checkIfPlainText(
        <>
          <span>Test</span>
        </>,
      ),
    ).toBe(false);
  });
});
