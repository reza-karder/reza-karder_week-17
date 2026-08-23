import clsx from "clsx";
import styles from "./Input.module.css";

function Input({ icon, className, ...others }) {
	return (
		<div className={styles.input_wrapper}>
			{icon}
			<input className={clsx(styles.input, className)} {...others} />
		</div>
	);
}

export default Input;
