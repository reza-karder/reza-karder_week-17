import BaseModal, { ModalBody, ModalFooter, ModalHeader } from "../BaseModal";
import Button from "../../common/Button";
import AppearanceBlock from "./AppearanceBlock";
import ColorsBlock from "./ColorsBlock";
import ListBehaviorBlock from "./ListBehaviorBlock";

function SettingsModal({ onClose, isOpen }) {
	return (
		<BaseModal onClose={onClose} isOpen={isOpen}>
			<ModalHeader title="header" onClose={onClose} />
			<ModalBody>
				<AppearanceBlock />
				<ColorsBlock />
				<ListBehaviorBlock />
			</ModalBody>
			<ModalFooter>
				<Button onClick={onClose}>Confirm</Button>
			</ModalFooter>
		</BaseModal>
	);
}

export default SettingsModal;
