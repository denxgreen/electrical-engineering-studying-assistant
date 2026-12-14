import type { ComponentProps } from "react";

export default function Button({className, children, type, ...props} : ComponentProps<"button">) {

    return (
	<button className={className} type={type} {...props}>{children}</button>
    );
}
