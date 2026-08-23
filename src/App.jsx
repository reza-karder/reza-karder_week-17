import SettingProvider from "./context/SettingContext";
import Header from "./components/layout/Header";

function App() {
	return (
		<SettingProvider>
			<Header />
		</SettingProvider>
	);
}

export default App;
