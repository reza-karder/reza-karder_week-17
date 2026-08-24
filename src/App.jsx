import SettingProvider from "./context/SettingContext";
import Header from "./components/layout/Header";
import ContactsProvider from "./context/ContactsContext";
import { ToastContainer } from "react-toastify";

function App() {
	return (
		<SettingProvider>
			<ContactsProvider>
        <Header />
        <ToastContainer />
      </ContactsProvider>
		</SettingProvider>
	);
}

export default App;
