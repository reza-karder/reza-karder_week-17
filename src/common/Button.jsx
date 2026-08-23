import { mixClassNames } from "../../utils/helpers";
import styles from "./Button.module.css";

function Button({
	children,
	variant = "contained",
	color = "primary",
	className = "",
	icon,
	...others
}) {
	return (
		<button
			{...others}
			className={mixClassNames([styles.button, styles[variant], styles[color], className])}
		>
			{icon}
			{children}
		</button>
	);
}

export default Button;
