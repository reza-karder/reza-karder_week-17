import { createContext, useEffect, useState } from "react";
import { THEME_COLORS } from "../constants/theme";

const INITIAL_SETTINGS = {
	theme: "dark",
	themeColor: THEME_COLORS[0],
	showRecents: true,
};

const getSetting = () => {
	const setting = JSON.parse(localStorage.getItem("setting"));
	return setting || INITIAL_SETTINGS;
};

const saveSetting = (setting) => {
	localStorage.setItem("setting", JSON.stringify(setting));
};

const SettingContext = createContext();

function SettingProvider({ children }) {
	const [setting, setSetting] = useState(getSetting);

	useEffect(() => {
		saveSetting(setting);
	}, [setting]);

	return (
		<SettingContext.Provider value={{ setting, setSetting }}>{children}</SettingContext.Provider>
	);
}

export default SettingProvider;
