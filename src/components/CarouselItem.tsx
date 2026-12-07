import { Box, Button, Typography } from "@mui/material";
import type { planType } from "../types";
import { buttonColors, cardColor, textColors } from "../theme/palette";
import { buttonEffectOnHover, buttonStyles } from "../styles";
import TaskAltIcon from "@mui/icons-material/TaskAlt";

type CarouselItemProp = {
  data: planType,
  onClick? : ()=>void,
  isActive:boolean
};

export default function CarouselItem({ data, isActive, onClick }: CarouselItemProp) {
  const borderRadius=17;
  return (
    <Box
    onClick={onClick}
      sx={{
          backgroundColor: isActive
            ? cardColor.background
            : cardColor.plainCard,
          transform: isActive ? "scaleY(1.2)" : null,
          transition: "all 0.3s ease-in-out",
          border: `2px solid ${isActive ? cardColor.background : buttonColors.login}`,
          borderRadius: isActive?`${borderRadius}px`:`${borderRadius/1.2}px`,
          minWidth : {
            laptop : "0%",
            tablet : "0%"
          },
          flex : {
            mobile : "0 0 100%",
            tablet : "0 0 60%",
            laptop : "0 0 30%",
          },
      }}
    >
      <Box
        sx={{
          display: "flex",
          flex: 1,
          flexDirection: "column",
          gap: 2,
          p: 4,
          transform : isActive ? 'scaleY(0.85)':null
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
              key={plan.text}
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
          disabled={!isActive}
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
            '&:hover' : buttonEffectOnHover
          }}
        >
          {data.actionLabel}
        </Button>
      </Box>
    </Box>
  );
}
