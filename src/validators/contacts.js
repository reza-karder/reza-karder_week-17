import * as yup from "yup"

const contactSchema = yup.object({
  name: yup.string().required("Name is required"),
  phone: yup.string().required("Phone is Required").matches(/^(\+98|0)?9\d{9}$/, "Phone is not valid"),
  email: yup.string().email("Email is not valid"),
  notes: yup.string(),
})

export { contactSchema }