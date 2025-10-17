import type {ComponentPropsWithRef} from "react";
import s from "./button.module.css"
import clsx from "clsx";


type Props = {
  variant?: "primary" | "secondary" | "outlined"
} & ComponentPropsWithRef<'button'>


export const ButtonR = ({variant = "primary", className, ...rest}: Props) => {
  return (
    <button className={clsx(s.button, s[variant], className)} {...rest} />

    // старый вариант

    // <button className={`${s.button}
    // ${variant === "primary" ? s.primary : ""}
    // ${variant === "outlined" ? s.outlined : ""}
    // ${variant === "secondary" ? s.secondary : ""}
    // ${className}
    // `}
    //
    //         {...rest}
    // />
  );
};