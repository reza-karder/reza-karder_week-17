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

function applyFilters(contacts, { search, showFavorites }) {
	let filteredContacts = [...contacts];

	// filter by search
	filteredContacts = filteredContacts.filter((contact) => {
		const { name, email, phone, notes } = contact;
		const searchFileds = [name, email, phone, notes];
		const matches = searchFileds.find((field) => field.includes(search.trim()));
		return matches;
	});

	// filter by favorites if enabled
	if (showFavorites) {
		filteredContacts = filteredContacts.filter((contact) => contact.isFavorite);
	}

	return filteredContacts;
}

function applySort(contatcs, sort) {
	const sorters = {
		"name-a-z": (values) => values.sort(),
		"name-z-a": (values) => values.sort().reverse(),
		newest: (values) => values.sort((a, b) => b.date - a.date),
		oldest: (values) => values.sort((a, b) => a.date - b.date),
		favorite: (values) => values.sort((a, b) => Number(b.isFavorite) - Number(a.isFavorite)),
	};
	const sortedContacts = sorters[sort](contatcs);

	return sortedContacts;
}

export {validator, applyFilters, applySort}