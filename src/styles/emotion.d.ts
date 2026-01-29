import "@emotion/react";

import { lightTheme } from "./theme";

type StotlesTheme = typeof lightTheme;

declare module "@emotion/react" {
  export interface Theme extends StotlesTheme {}
}
