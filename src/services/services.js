const API_URL = "http://localhost:3000";

const getAllContacts = () => fetch(`${API_URL}/contacts`);

const createSingleContact = (contact) =>
	fetch(`${API_URL}/contacts`, { method: "post", body: JSON.stringify(contact) });

const updateSingleContact = (contactId, contact) =>
	fetch(`${API_URL}/contacts/${contactId}`, {
		method: "PATCH",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(contact),
	});

const deleteSingleContact = (contactId) =>
	fetch(`${API_URL}/contacts/${contactId}`, {
		method: "DELETE",
		headers: {
			"Content-Type": "application/json",
		},
	});

const deleteMultipleContacts = (contactsId) => {
	const promises = contactsId.map((contactId) => deleteSingleContact(contactId));
	return Promise.all(promises);
};

export {
	getAllContacts,
	createSingleContact,
	updateSingleContact,
	deleteMultipleContacts,
	deleteSingleContact,
};
