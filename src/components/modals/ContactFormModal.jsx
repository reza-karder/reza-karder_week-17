import BaseModal, { ModalBody, ModalFooter, ModalHeader } from "./BaseModal.jsx";
import Button from "./../common/Button";
import styles from "./ContactFormModal.module.css";
import FormField from "../common/FormField.jsx";
import CONTACT_FORM_FIELDS from "../../constants/contactForm.js";
import { useEffect } from "react";
import { createSingleContact, updateSingleContact } from "../../services/services.js";
import { useContacts } from "../../context/ContactsContext.jsx";
import { useSetting } from "../../context/SettingContext.jsx";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { contactSchema } from "../../validators/contacts.js";

const DEFAULT_FORM_DATA = {
	name: "",
	email: "",
	phone: "",
	notes: "",
};

function ContactFormModal({
	mode = "ADD",
	isOpen,
	onClose,
	intialFormData = DEFAULT_FORM_DATA,
	contactId,
}) {
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors, isDirty },
	} = useForm({
		defaultValues: intialFormData,
		mode: "onBlur",
		reValidateMode: "onChange",
		resolver: yupResolver(contactSchema),
	});
	const { setting } = useSetting();
	const { dispatch } = useContacts();

	const showToast = (message, type) => {
		toast(message, { theme: setting.theme, type });
	};

	const addContact = (contact) => {
		const contactData = { ...contact, date: Date.now(), isFavorite: false };
		createSingleContact(contactData)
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

	const onSubmit = (formData) => {
		console.log("sd");
		if (mode === "ADD") {
			addContact(formData);
		} else {
			editContact(formData);
		}
	};

	useEffect(() => {
		return reset;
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
							errorMessage={errors[field.name]?.message}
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
				<Button disabled={!isDirty} onClick={handleSubmit(onSubmit)}>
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
