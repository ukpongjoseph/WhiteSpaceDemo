import { createTheme } from "@mui/material/styles";
import { whitespaceTypography } from "./typography";
import { appBreakPoints } from "./breakpoint";

export const appTheme = createTheme({
    typography : whitespaceTypography,
    breakpoints : appBreakPoints,
})