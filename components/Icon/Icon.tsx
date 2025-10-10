import css from "./Style.module.css";

type IconProps = {
  name: string;
  width?: number;
  height?: number;
  className?: object;
  color?: string;
  onClick?: () => void;
};

export const Icon = ({
  name,
  width = 24,
  height = 24,
  color = "black",
  onClick,
  className,
}: IconProps) => (
  <svg
    width={width}
    height={height}
    fill={color}
    aria-hidden="true"
    onClick={() => onClick?.()}
    className={`cursor-pointer ${className ?? ""}`}
  >
    <use href={`/sprite.svg#${name}`} />
  </svg>
);
