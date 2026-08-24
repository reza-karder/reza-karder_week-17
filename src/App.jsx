import SettingProvider from "./context/SettingContext";
import Header from "./components/layout/Header";
import ContactsProvider from "./context/ContactsContext";
import { ToastContainer } from "react-toastify";
import ContactsPanel from "./components/contacts/ContactsPanel";
import FiltersProvider from "./context/FiltersContext";

function App() {
	return (
		<SettingProvider>
			<ContactsProvider>
				<FiltersProvider>
					<Header />
					<main>
						<ContactsPanel />
					</main>
					<ToastContainer />
				</FiltersProvider>
			</ContactsProvider>
		</SettingProvider>
	);
}

export default App;
