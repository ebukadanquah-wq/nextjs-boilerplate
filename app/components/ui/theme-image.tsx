import Image, { type ImageProps } from "next/image";

interface ThemeImageProps extends Omit<ImageProps, "className"> {
  className?: string;
  invertOnDark?: boolean;
}

export function ThemeImage({
  className = "",
  invertOnDark = true,
  alt,
  ...props
}: ThemeImageProps) {
  const darkClass = invertOnDark ? "dark:invert" : "";
  return (
    <Image
      alt={alt}
      className={`${darkClass} ${className}`.trim()}
      {...props}
    />
  );
}
