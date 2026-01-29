import userEvent from "@testing-library/user-event";
import { renderSimpleUiComponent, screen } from "testing/test-utils";

import BetaIcon from "./BetaIcon";

describe("BetaIcon", () => {
  it("renders frameworks beta icon with tooltip", async () => {
    renderSimpleUiComponent(<BetaIcon BetaFeature="frameworks" />);
    const betaText = screen.getByText("BETA");
    expect(betaText).toBeInTheDocument();

    await userEvent.hover(betaText);

    const tooltip = await screen.findByRole("tooltip");
    expect(tooltip).toHaveTextContent(/Frameworks is a beta feature/);
    expect(tooltip).toHaveTextContent(/Please reach out to our team/);
  });

  it("renders spendData beta icon with tooltip", async () => {
    renderSimpleUiComponent(<BetaIcon BetaFeature="spendData" />);
    const betaText = screen.getByText("BETA");
    expect(betaText).toBeInTheDocument();

    await userEvent.hover(betaText);

    const tooltip = await screen.findByRole("tooltip");

    expect(tooltip).toHaveTextContent(/Invoiced spend is a beta feature/);
    expect(tooltip).toHaveTextContent(/Please reach out to our team/);
  });
});
