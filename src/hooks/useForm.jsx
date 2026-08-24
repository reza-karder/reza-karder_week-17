import { useEffect, useState } from "react";

function useForm(intialFormData, validator) {
	const [formData, setFormData] = useState(intialFormData);
	const [errors, setErrors] = useState({});
	const [blured, setBlured] = useState({});

	const handleChange = (event) => {
		const { name, value } = event.target;
		setFormData((prevValues) => ({ ...prevValues, [name]: value }));
	};

	const handleBlur = (event) => {
		const { name } = event.target;
		setBlured((prevValues) => ({ ...prevValues, [name]: true }));
	};

	const getErrors = () => {
		const validationResults = validator(formData);
		const results = {};
		Object.entries(validationResults).forEach(([fieldName, error]) => {
			if (blured[fieldName]) {
				results[fieldName] = error;
			}
		});
		return results;
	};

	const setAllBlured = () => {
		const results = {};
		Object.keys(formData).forEach((fieldName) => (results[fieldName] = true));
		setBlured(results);
	};

	const resetForm = () => {
		setFormData(intialFormData);
		setBlured({});
		setErrors({});
	};

	const onSubmit = (handleSubmit) => {
		const errorResults = getErrors();
		if (Object.keys(errorResults).length) {
			setAllBlured();
			setErrors(errorResults);
		} else {
			handleSubmit(formData);
		}
	};

	useEffect(() => {
		setErrors(getErrors());
	}, [formData, blured]);

	const register = (name) => {
		return {
			name: name,
			value: formData[name],
			onChange: handleChange,
			onBlur: handleBlur,
		};
	};

	return { register, onSubmit, errors, formData, resetForm };
}

export default useForm;
