import clsx from "clsx";
import styles from "./FormField.module.css";

function FormField({ children, optional, label, id, errorMessage }) {
	return (
		<div className={clsx(styles.form_field, errorMessage && styles.error)}>
			{label && (
				<label className={styles.label} htmlFor={id}>
					{label} {optional && <span>(optional)</span>}
				</label>
			)}
			{children}
			{errorMessage && <span className={styles.error_message}> {errorMessage} </span>}
		</div>
	);
}

export default FormField;
