import styles from "./ContactProfile.module.css";
import Avatar from "../common/Avatar";
import clsx from "clsx";
import Button from "../common/Button";
import React, { useState } from "react";
import DeleteConfirmModal from "../modals/DeleteConfirmModal";
import ContactFormModal from "../modals/ContactFormModal";
import { useContacts } from "../../context/ContactsContext";
import { useSetting } from "../../context/SettingContext";
import { toast } from "react-toastify";
import { deleteSingleContact, updateSingleContact } from "../../services/services";
import NotFound from "./NotFound";

function ContactProfile() {
	const { contacts, activeContactId, dispatch } = useContacts();
	const { setting } = useSetting();
	const activeContact = contacts.find((contact) => contact.id === activeContactId);
	const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
	const [isContactModalOpen, setIsContactModalOpen] = useState(false);
	const formattedDate = new Date(activeContact?.date).toLocaleDateString();

	const showToast = (message, type) => {
		toast(message, { theme: setting.theme, type });
	};

	const handleToggleFavorite = () => {
		updateSingleContact(activeContact?.id, { isFavorite: !activeContact?.isFavorite })
			.then((res) => res.json())
			.then((json) => {
				dispatch({ type: "EDIT_CONTACT", payload: { contactId: activeContact?.id, updatedContact: json } });
			})
			.catch(() => showToast("something went wrong", "error"));
	};

	const handleDelete = () => {
		deleteSingleContact(activeContact?.id)
			.then(() => dispatch({ type: "DELETE_SINGLE_CONTACT", payload: activeContact?.id }))
			.catch(() => showToast("something went wrong", "error"));
    setIsDeleteModalOpen(false)
	};

  if(!activeContact) {
    return <NotFound />
  }

	return (
		<React.Fragment>
			<div className={styles.profile_container}>
				<Button
					variant="outlined"
					color="secondary"
					className={styles.back_btn}
					onClick={() => dispatch({ type: "SET_ACTIVE_CONTACT_ID", payload: null })}
				>
					Back
				</Button>

				<div className={styles.profile__header}>
					<Avatar size="lg" name={activeContact.name} />
					<div>
						<div className={styles.name_wrapper}>
							<div className={styles.profile__name}>{activeContact.name}</div>
							<i
								onClick={handleToggleFavorite}
								className={clsx(
									"fa-star",
									styles.favorite_icon,
									activeContact.isFavorite && styles.active,
									activeContact.isFavorite ? "fa-solid" : "fa-regular"
								)}
							></i>
						</div>
						<span className={styles.profile__date}>Added {formattedDate}</span>
					</div>
				</div>

				<div className={styles.profile__actions}>
					<ActionButton
						HTMLTag="a"
						href={`tel:+98${activeContact.phone.slice(1)}`}
						iconClassName="fa-solid fa-phone"
						label="Call"
					/>
					<ActionButton
						HTMLTag="a"
						href={activeContact.email ? `mailto:${activeContact.email}` : "#"}
						className={!activeContact.email && styles.disabled}
						iconClassName="fa-solid fa-envelope"
						label="Email"
					/>
					<ActionButton
						HTMLTag="button"
						iconClassName="fa-solid fa-pen"
						label="Edit"
						onClick={() => setIsContactModalOpen(true)}
					/>
					<ActionButton
						HTMLTag="button"
						className={styles.delete_btn}
						iconClassName="fa-solid fa-trash"
						label="Delete"
						onClick={() => setIsDeleteModalOpen(true)}
					/>
				</div>

				<div>
					<ContactInfo title="Phone" text={activeContact.phone} />
					{activeContact.email && <ContactInfo title="Email" text={activeContact.email} />}
					{activeContact.notes && (
						<>
							<hr className={styles.line} />
							<ContactInfo title="Notes" text={activeContact.notes} />
						</>
					)}
				</div>
			</div>
			<DeleteConfirmModal
				isOpen={isDeleteModalOpen}
				onClose={() => setIsDeleteModalOpen(false)}
				onConfirm={handleDelete}
				warningText={`Do You want to delete ${activeContact.name} from your contacts?`}
			/>
			{isContactModalOpen && (
				<ContactFormModal
					isOpen={isContactModalOpen}
					onClose={() => setIsContactModalOpen(false)}
					mode="EDIT"
					intialFormData={{
						name: activeContact.name,
						email: activeContact.email,
						phone: activeContact.phone,
						notes: activeContact.notes,
					}}
					contactId={activeContact.id}
				/>
			)}
			<div className={styles.backdrop}></div>
		</React.Fragment>
	);
}

function ActionButton({ HTMLTag, className, iconClassName, label, ...attributes }) {
	return (
		<HTMLTag className={clsx(styles.action_btn, className)} {...attributes}>
			<i className={iconClassName}></i>
			<span>{label}</span>
		</HTMLTag>
	);
}

function ContactInfo({ title, text }) {
	return (
		<div className={styles.profile__info}>
			<p className={styles.info__title}>{title}</p>
			<p className={styles.info__text}>{text}</p>
		</div>
	);
}

export default ContactProfile;
