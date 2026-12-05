import type { ComponentProps } from "react";

export default function Button({className, type, text} : ComponentProps<"button"> & {text:string}) {

    return (
	<div>
	    <button className={className} type={type}>{text}</button>
	</div>
    );
}
