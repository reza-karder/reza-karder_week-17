import { createContext, useContext, useEffect, useReducer } from "react";
import { getAllContacts } from "../services/services";
import { useSetting } from "./SettingContext";
import { toast } from "react-toastify";

const INTIAL_STATE = {
	activeContactId: "",
	contacts: [],
};

const ContactsContext = createContext();

export function useContacts() {
	return useContext(ContactsContext);
}

function reducer(state, action) {
	switch (action.type) {
		case "SET_CONTACTS":
			return {
				...state,
				contacts: action.payload,
			};

		case "ADD_CONTACT":
			return {
				...state,
				contacts: [action.payload, ...state.contacts],
			};

		case "EDIT_CONTACT":
			const { updatedContact, contactId } = action.payload;
			const contacts = state.contacts.map((contact) =>
				contact.id === contactId ? { ...contact, ...updatedContact } : contact
			);
			return {
				...state,
				contacts,
			};

		case "SET_ACTIVE_CONTACT_ID":
			return {
				...state,
				activeContactId: action.payload,
			};

		case "DELETE_MULTI_CONTACTS":
			return {
				...state,
				contacts: state.contacts.filter((contact) => !action.payload.includes(contact.id)),
			};

		case "DELETE_SINGLE_CONTACT":
			return {
				...state,
				contacts: state.contacts.filter((contact) => action.payload !== contact.id),
			};

		default:
			return state;
	}
}

function ContactsProvider({ children }) {
	const [state, dispatch] = useReducer(reducer, INTIAL_STATE);
	const { settings } = useSetting();

	useEffect(() => {
		getAllContacts()
			.then((res) => res.json())
			.then((json) => dispatch({ type: "SET_CONTACTS", payload: json }))
			.catch(() => toast("مشکلی پیش آمده", { theme: settings.theme, type: "error" }));
	}, []);

	return (
		<ContactsContext.Provider value={{ ...state, dispatch }}>{children}</ContactsContext.Provider>
	);
}

export default ContactsProvider;
