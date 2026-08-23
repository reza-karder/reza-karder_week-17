import { mixClassNames } from "../../utils/helpers";
import styles from "./Input.module.css";

function TextArea({ className, ...others }) {
	return <textarea className={mixClassNames([styles.input, className])} {...others} />;
}

export default TextArea;
