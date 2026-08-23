import styles from "./BaseModal.module.css";
import clsx from "clsx";

function BaseModal({ children, isOpen, onClose, fullWidth = true }) {
	if (isOpen) {
		return (
			<div className={clsx(styles.modal_wrapper, fullWidth && styles.full_width)}>
				<div className={styles.modal}>{children}</div>
				<div className={styles.backdrop} onClick={onClose}></div>
			</div>
		);
	}

	return null;
}

export function ModalHeader({ onClose, title }) {
	return (
		<div className={styles.modal__header}>
			<h5 className={styles.header__title}>{title}</h5>
			<button onClick={onClose} className={styles.header__close_btn}>
				<i className="fa-solid fa-xmark"></i>
			</button>
		</div>
	);
}

export function ModalBody({ children }) {
	return <div className={styles.modal__body}>{children}</div>;
}

export function ModalFooter({ children }) {
	return <div className={styles.modal__footer}>{children}</div>;
}

export default BaseModal;
