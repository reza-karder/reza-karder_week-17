import SettingProvider from "./context/SettingContext";
import Header from "./components/layout/Header";
import ContactsProvider from "./context/ContactsContext";

function App() {
	return (
		<SettingProvider>
			<ContactsProvider>
        <Header />
      </ContactsProvider>
		</SettingProvider>
	);
}

export default App;
