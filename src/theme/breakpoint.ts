import type { ThemeOptions } from "@mui/material/styles";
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

export const appBreakPoints : ThemeOptions["breakpoints"] = {
    values : {
        mobile : 0,
        tablet : 600,
        laptop : 1150,
        desktop : 1440,
        largerDesktop : 1920
    }
}