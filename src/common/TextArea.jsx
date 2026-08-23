import clsx from "clsx";
import styles from "./Input.module.css";

function TextArea({ className, ...others }) {
	return <textarea className={clsx(styles.input, className)} {...others} />;
}

export default TextArea;
