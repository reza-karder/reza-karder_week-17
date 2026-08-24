import { applyFilters, applySort } from "../../utils/utils";
import Button from "../common/Button";
import ContactCard from "./ContactCard";
import styles from "./ContactsBlock.module.css";
import DeleteConfirmModal from "../modals/DeleteConfirmModal";
import { useState } from "react";
import { useContacts } from "../../context/ContactsContext";
import { useFilters } from "../../context/FiltersContext";
import { deleteMultipleContacts } from "../../services/services";
import { toast } from "react-toastify";
import { useSetting } from "../../context/SettingContext";

function ContactsBlock({ sort }) {
  const {contacts, dispatch, activeContactId} = useContacts()
  const {setting} = useSetting()
  const {filters} = useFilters()

  const [selectedContacts, setSelectedContacts] = useState([])
	const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const isSelectMode = Boolean(selectedContacts.length)
  const filteredContacts = applyFilters(contacts, filters)
  const sortedContacts = applySort(filteredContacts, sort)

    const showToast = (message, type) => {
      toast(message, { theme: setting.theme, type });
    };

	const onSelectAll = () => {
		const contactsID = filteredContacts.map((contact) => contact.id);
		setSelectedContacts(contactsID);
	};

	const onCancel = () => {
		setSelectedContacts([]);
	};

	const onDeleteAll = () => {
		deleteMultipleContacts(selectedContacts)
      .then(() => dispatch({ type: "DELETE_MULTI_CONTACTS", payload: selectedContacts }))
      .catch(() => showToast("something went wrong", "error"))
		setIsDeleteModalOpen(false);
    setSelectedContacts([])
	};

	return (
		<div>
			{isSelectMode && (
				<SelecttionButtons
					onSelectAll={onSelectAll}
					onCancel={onCancel}
					onDeleteAll={onDeleteAll}
					selectedContacts={selectedContacts}
					isDeleteModalOpen={isDeleteModalOpen}
					setIsDeleteModalOpen={setIsDeleteModalOpen}
				/>
			)}
			<ul className={styles.contacts_list}>
				{sortedContacts.map((contact) => (
					<ContactCard
						key={contact.id}
						{...contact}
						active={contact.id === activeContactId}
						onActive={() => dispatch({  type: "SET_ACTIVE_CONTACT_ID", payload: contact.id})}
						selected={selectedContacts.includes(contact.id)}
						setSelectedContacts={setSelectedContacts}
						isSelectMode={isSelectMode}
					/>
				))}
			</ul>
		</div>
	);
}

function SelecttionButtons({
	onSelectAll,
	onCancel,
	onDeleteAll,
	selectedContacts,
	setIsDeleteModalOpen,
	isDeleteModalOpen,
}) {
	return (
		<div className={styles.selecting_btns}>
			<Button className={styles.select_all_btn} onClick={onSelectAll}>
				Select All
			</Button>
			<Button
				variant="contained"
				color="error"
				className={styles.select_all_btn}
				onClick={() => setIsDeleteModalOpen(true)}
			>
				Delete All
			</Button>
			<Button
				variant="outlined"
				color="secondary"
				className={styles.select_all_btn}
				onClick={onCancel}
			>
				Cancel Selecting
			</Button>
			<DeleteConfirmModal
				isOpen={isDeleteModalOpen}
				onClose={() => setIsDeleteModalOpen(false)}
				warningText={`Do you want to delete all the ${selectedContacts.length} Contacts you have choosen?`}
				onConfirm={onDeleteAll}
			/>
		</div>
	);
}

export default ContactsBlock;
