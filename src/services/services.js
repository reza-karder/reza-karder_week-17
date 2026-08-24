const API_URL = "http://localhost:3000"

const getAllContacts = () => fetch(`${API_URL}/contacts`)

export { getAllContacts }