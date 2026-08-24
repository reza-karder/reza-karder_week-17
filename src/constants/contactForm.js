import Input from "../components/common/Input";
import TextArea from "../components/common/TextArea";

const CONTACT_FORM_FIELDS = [
	{
		id: "name",
    name: "name",
		label: "name",
		placeholder: "Full name",
		optional: false,
		type: "text",
		component: Input,
	},
	{
		id: "phone",
    name: "phone",
		label: "Phone",
		placeholder: "+98 911 111 1111",
		optional: false,
		type: "phone",
		component: Input,
	},
	{
		id: "email",
    name: "email",
		label: "Email",
		placeholder: "name@example.com",
		optional: true,
		type: "email",
		component: Input,
	},
	{
		id: "notes",
    name: "notes",
		label: "Notes",
		placeholder: "How you know them, reminders",
		optional: true,
		type: "text",
		component: TextArea,
	},
];

export default CONTACT_FORM_FIELDS