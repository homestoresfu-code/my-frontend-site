import React, { forwardRef } from "react";

// agar tumne apna cn() utils banaya hai use import karo
// warna className direct rakhna
function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

const Label = forwardRef(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
      className
    )}
    {...props}
  />
));

Label.displayName = "Label";

export { Label };
