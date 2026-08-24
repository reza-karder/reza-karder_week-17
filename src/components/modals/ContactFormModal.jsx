import BaseModal, { ModalBody, ModalFooter, ModalHeader } from "./BaseModal.jsx";
import Button from "./../common/Button";
import styles from "./ContactFormModal.module.css";
import FormField from "../common/FormField.jsx";
import CONTACT_FORM_FIELDS from "../../constants/contactForm.js";
import useForm from "../../hooks/useForm.jsx";
import { useEffect } from "react";
import { createSingleContact, updateSingleContact } from "../../services/services.js";
import { useContacts } from "../../context/ContactsContext.jsx";
import { useSetting } from "../../context/SettingContext.jsx";
import { toast } from "react-toastify";

const DEFAULT_FORM_DATA = {
	name: "",
	email: "",
	phone: "",
	notes: "",
};

const validator = (formData) => {
	const results = {};
	const { name, phone, email } = formData;
	const PHONE_REGEX = /^09\d{9}$/;
	const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	if (!name.trim()) {
		results.name = "name is required";
	}

	if (!PHONE_REGEX.test(phone)) {
		results.phone = "phone is not valid";
	}

	if (!phone.trim()) {
		results.phone = "phone is required";
	}

	if (email && !EMAIL_REGEX.test(email)) {
		results.email = "email is not valid";
	}

	return results;
};

function ContactFormModal({
	mode = "ADD",
	isOpen,
	onClose,
	intialFormData = DEFAULT_FORM_DATA,
	contactId,
}) {
	const { errors, register, onSubmit, resetForm } = useForm(intialFormData, validator);
	const { setting } = useSetting();
	const { dispatch } = useContacts();

	const showToast = (message, type) => {
		toast(message, { theme: setting.theme, type });
	};

	const addContact = (contact) => {
		createSingleContact(contact)
			.then((res) => res.json())
			.then((json) => {
				dispatch({ type: "ADD_CONTACT", payload: json });
				showToast("User Added Successfuly", "success");
				onClose();
			})
			.catch(() => showToast("Something went wrong", "error"));
	};

	const editContact = (contact) => {
		updateSingleContact(contactId, contact)
			.then((res) => res.json())
			.then((json) => {
				dispatch({ type: "EDIT_CONTACT", payload: { contactId, updatedContact: json } });
        showToast("User Edited Successfuly", "success");
				onClose();
			})
			.catch(() => showToast("Something went wrong", "error"));
	};

	const handleSubmit = (formData) => {
		if (mode === "ADD") {
			addContact(formData);
		} else {
			editContact(formData);
		}
	};

	useEffect(() => {
		return resetForm;
	}, []);

	return (
		<BaseModal isOpen={isOpen} onClose={onClose}>
			<ModalHeader onClose={onClose} title={mode === "ADD" ? "Add Contact" : "Edit Contact"} />

			<ModalBody>
				<form className={styles.form}>
					{CONTACT_FORM_FIELDS.map((field) => (
						<FormField
							key={field.id}
							id={field.id}
							label={field.label}
							optional={field.optional}
							errorMessage={errors[field.name]}
						>
							<field.component
								id={field.id}
								placeholder={field.placeholder}
								{...register(field.name)}
							/>
						</FormField>
					))}
				</form>
			</ModalBody>

			<ModalFooter>
				<Button onClick={() => onSubmit(handleSubmit)}>
					{mode === "ADD" ? "Add Contact" : "Edit Contact"}
				</Button>
				<Button onClick={onClose} variant="outlined" color="secondary">
					Cancel
				</Button>
			</ModalFooter>
		</BaseModal>
	);
}

export default ContactFormModal;
