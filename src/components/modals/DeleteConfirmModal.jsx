import styles from "./DeleteConfirmModal.module.css";
import BaseModal, { ModalBody, ModalFooter } from "./BaseModal";
import Button from "../common/Button";

function DeleteConfirmModal({ warningText, onConfirm, onClose, isOpen }) {
	return (
		<BaseModal isOpen={isOpen} onClose={onClose} fullWidth={false}>
			<ModalBody>
				<span className={styles.icon}>
					<i className="fa-solid fa-trash"></i>
				</span>
				<p className={styles.warning_text}>{warningText}</p>
			</ModalBody>
			<ModalFooter>
				<Button color="error" onClick={onConfirm}>
					Delete Contact
				</Button>
				<Button variant="outlined" color="secondary" onClick={onClose}>
					Cancel
				</Button>
			</ModalFooter>
		</BaseModal>
	);
}

export default DeleteConfirmModal;
