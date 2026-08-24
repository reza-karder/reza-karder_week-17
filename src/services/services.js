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

export { getAllContacts, createSingleContact, updateSingleContact };
