import type { ComponentProps } from "react";

export default function Input({className, type, ...props} : ComponentProps<"input">) {

    return (
	<div>
	    <input className={className} type={type} {...props} />
	</div>
    );
}
