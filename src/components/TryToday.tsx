import { Box, Button, Typography } from "@mui/material";
import type { cardCommon } from "../types";
type tryTodayProps={
    data : cardCommon
}
export default function TryToday({data} : tryTodayProps){
    return (
        <Box>
            <Box>
                <Typography>{data.title}</Typography>
                <Typography>{data.subtitle}</Typography>
                <Button>{data.actionLabel}</Button>
            </Box>
            <Typography>On a big team? {" "} Contact sales</Typography>
        </Box>
    )
}