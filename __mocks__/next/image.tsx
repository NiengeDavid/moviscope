import { forwardRef } from "react";

const NextImage = forwardRef<HTMLImageElement, Record<string, unknown>>(
  ({ src, alt, ...props }, ref) => (
    <img ref={ref} src={src as string} alt={alt as string} {...props} />
  ),
);

NextImage.displayName = "NextImage";
export default NextImage;
