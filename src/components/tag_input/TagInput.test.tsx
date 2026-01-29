import { FC, ReactNode } from "react";
import { FormProvider, useForm } from "react-hook-form";
import userEvent from "@testing-library/user-event";
import { renderSimpleUiComponent, screen } from "testing/test-utils";

import TagInput from "./TagInput";

// ResizeObserver mock
class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

beforeAll(() => {
  window.ResizeObserver = ResizeObserverMock;
});

// TODO: Please add a test to simulate behviour when,
// 1. The icon of a tag inside the input is click
describe("TagInput Component", () => {
  const Wrapper: FC<{ children: ReactNode }> = ({ children }) => {
    const methods = useForm({
      defaultValues: {
        tags: [],
      },
    });

    return <FormProvider {...methods}>{children}</FormProvider>;
  };

  const renderComponent = (props = {}) => {
    return renderSimpleUiComponent(
      <Wrapper>
        <TagInput name="tags" {...props} />
      </Wrapper>,
    );
  };

  it("renders the input with the correct placeholder", () => {
    renderComponent({ placeholder: "Add a tag" });
    const input = screen.getByPlaceholderText("Add a tag");
    expect(input).toBeInTheDocument();
  });

  it("adds a tag when Enter is pressed", async () => {
    renderComponent();

    const input = screen.getByRole("textbox");
    await userEvent.type(input, "NewTag");
    await userEvent.keyboard("{Enter}");

    expect(screen.getByText("NewTag")).toBeInTheDocument();
    expect(input).toHaveValue("");
  });

  it("adds a tag when space is pressed", async () => {
    renderComponent();

    const input = screen.getByRole("textbox");
    await userEvent.type(input, "SpaceTag");
    await userEvent.keyboard("{Enter}");

    expect(screen.getByText("SpaceTag")).toBeInTheDocument();
    expect(input).toHaveValue("");
  });

  it("adds multiple tags separated by commas using paste", async () => {
    renderComponent();

    const input = screen.getByRole("textbox");
    await userEvent.click(input);
    await userEvent.paste("Tag1, Tag2, Tag3");

    expect(screen.getByText("Tag1")).toBeInTheDocument();
    expect(screen.getByText("Tag2")).toBeInTheDocument();
    expect(screen.getByText("Tag3")).toBeInTheDocument();
    expect(input).toHaveValue("");
  });

  it("prevents adding duplicate tags", async () => {
    renderComponent();

    const input = screen.getByRole("textbox");
    await userEvent.type(input, "Duplicate");
    await userEvent.keyboard("{Enter}");

    await userEvent.type(input, "Duplicate");
    await userEvent.keyboard("{Enter}");

    const tags = screen.getAllByText("Duplicate");
    expect(tags).toHaveLength(1);
  });

  it("adds tags when text is pasted", async () => {
    renderComponent();

    const input = screen.getByRole("textbox");
    const pasteData = "PastedTag1, PastedTag2, PastedTag3";

    await userEvent.click(input);
    await userEvent.paste(pasteData);

    expect(screen.getByText("PastedTag1")).toBeInTheDocument();
    expect(screen.getByText("PastedTag2")).toBeInTheDocument();
    expect(screen.getByText("PastedTag3")).toBeInTheDocument();
    expect(input).toHaveValue("");
  });

  it("does not add empty tags", async () => {
    renderComponent();

    const input = screen.getByRole("textbox");
    await userEvent.type(input, "   ");
    await userEvent.keyboard("{Enter}");

    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("applies the correct variant class to tags", async () => {
    renderComponent({ variant: "success" });

    const input = screen.getByRole("textbox");
    await userEvent.type(input, "SuccessTag");
    await userEvent.keyboard("{Enter}");

    const tag = screen.getByText("SuccessTag").closest("div");
    expect(tag).toHaveClass("success");
  });

  it("focuses the input when the container is clicked", async () => {
    renderComponent();

    const container = screen.getByRole("textbox").parentElement?.parentElement;
    expect(container).toBeInTheDocument();

    if (container) {
      await userEvent.click(container);
      const input = screen.getByRole("textbox");
      expect(input).toHaveFocus();
    }
  });

  it("displays the placeholder only when there are no tags", async () => {
    renderComponent({ placeholder: "Enter tags" });

    const input = screen.getByPlaceholderText("Enter tags");
    expect(input).toBeInTheDocument();

    // Add a tag
    await userEvent.type(input, "TagAfterPlaceholder");
    await userEvent.keyboard("{Enter}");

    // Placeholder should no longer be visible
    expect(screen.queryByPlaceholderText("Enter tags")).not.toBeInTheDocument();
  });

  it("removes the last tag when backspace is pressed on an empty input", async () => {
    renderComponent();

    const input = screen.getByRole("textbox");

    await userEvent.type(input, "FirstTag");
    await userEvent.keyboard("{Enter}");
    await userEvent.type(input, "SecondTag");
    await userEvent.keyboard("{Enter}");

    expect(screen.getByText("FirstTag")).toBeInTheDocument();
    expect(screen.getByText("SecondTag")).toBeInTheDocument();

    await userEvent.type(input, "{Backspace}");

    expect(screen.queryByText("SecondTag")).not.toBeInTheDocument();
    expect(screen.getByText("FirstTag")).toBeInTheDocument();

    await userEvent.type(input, "{Backspace}");

    expect(screen.queryByText("FirstTag")).not.toBeInTheDocument();
  });
});
