import { renderSimpleUiComponent, screen } from "testing/test-utils";

import PaidContentBanner from "./PaidContentBanner";

describe("PaidContentBanner", () => {
  it("renders the banner content", () => {
    const description = "Banner description";

    renderSimpleUiComponent(<PaidContentBanner description={description} paidPlanType="basic" />);

    expect(screen.getByText(description)).toBeInTheDocument();
  });
});
