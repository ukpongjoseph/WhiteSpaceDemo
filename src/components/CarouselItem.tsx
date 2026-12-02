import { Box, Button, Typography } from "@mui/material";
import type { planType } from "../types";
import { useState } from "react";
import { buttonColors, cardColor, textColors } from "../theme/palette";
import { buttonStyles } from "../styles";
import TaskAltIcon from "@mui/icons-material/TaskAlt";

type CarouselItemProp = {
  data: planType;
};

export default function CarouselItem({ data }: CarouselItemProp) {
  const [isActive, setIsActive] = useState<Boolean>(true);
  return (
    <Box
      sx={{
        "&:hover": {
          backgroundColor: isActive
            ? cardColor.background
            : cardColor.plainCard,
          transform: isActive ? "scaleY(1.2)" : null,
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          flex: 1,
          flexDirection: "column",
          gap: 2,
          border: `2px solid ${isActive ? cardColor.background : buttonColors.login}`,
          borderRadius: "10px",
          p: 4,
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <Typography
            variant="subtitle1"
            sx={{
              color: isActive
                ? textColors.whiteVariant
                : textColors.blackVariant,
            }}
          >
            {data.plan}
          </Typography>
          <Typography
            variant="h4"
            sx={{
              color: isActive
                ? textColors.activePlanVariant
                : textColors.blackVariant,
            }}
          >
            ${data.price}
          </Typography>
          <Typography
            variant="subtitle2"
            sx={{
              color: isActive
                ? textColors.whiteVariant
                : textColors.blackVariant,
            }}
          >
            {data.planDescription}
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 1.5,
          }}
        >
          {data.planFeatures.map((plan) => (
            <Typography
              variant="overline"
              sx={{
                display: "flex",
                gap: 1,
                alignItems: "center",
                color: isActive
                  ? textColors.whiteVariant
                  : textColors.blackVariant,
              }}
            >
              <TaskAltIcon
                sx={{
                  color: isActive
                    ? textColors.activePlanVariant
                    : textColors.blackVariant,
                }}
              />
              {plan.text}
            </Typography>
          ))}
        </Box>
        <Button
          sx={{
            ...buttonStyles,
            backgroundColor: isActive ? buttonColors.normal : null,
            border: `2px solid ${!isActive ? buttonColors.login : null}`,
            color: !isActive
              ? textColors.blackVariant
              : textColors.whiteVariant,
            p: 2,
            width: {
              mobile: "70%",
              tablet: "60%",
              desktop: "50%",
            },
          }}
        >
          {data.actionLabel}
        </Button>
      </Box>
    </Box>
  );
}
