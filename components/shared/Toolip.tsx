import {Tooltip, TooltipContent, TooltipProvider, TooltipTrigger} from "@/components/ui/tooltip";
import {ReactNode} from "react";

export function TooltipContainer({
  text,
  children,
}: {
  text: string;
  children: ReactNode;
}) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>{children}</TooltipTrigger>
        <TooltipContent>
          <p className="max-w-[200px]">{text}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
