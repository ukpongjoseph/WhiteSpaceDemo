import type { Breakpoints, ThemeOptions } from "@mui/material/styles";
import { unstable_createBreakpoints as createBreakpoints} from "@mui/material/styles";
declare module '@mui/material/styles' {
  interface BreakpointOverrides {
    xs: false;
    sm: false;
    md: false;
    lg: false;
    xl: false;
    mobile: true; 
    tablet: true;
    // desktop starting from 1150
    laptop: true;
    // desktop starting from 1440
    desktop: true;
    // desktop starting from  1920
    largerDesktop : true;
  }
}

export const appBreakPoints : Breakpoints = createBreakpoints({
    values : {
        mobile : 0,
        tablet : 600,
        laptop : 1000,
        desktop : 1400,
        largerDesktop : 1800
    }
})