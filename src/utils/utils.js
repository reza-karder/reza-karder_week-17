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

export {validator}