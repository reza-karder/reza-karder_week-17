import { createContext, useContext, useEffect, useState } from "react";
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

const applySetting = (setting) => {
	const { themeColor, theme } = setting;
	const root = document.documentElement;

	// set the theme
	root.dataset.theme = theme;

	// set the theme colors
	for (const intensity in themeColor) {
		root.style.setProperty(`--color-primary-${intensity}`, themeColor[intensity]);
	}
};

const SettingContext = createContext();

export function useSetting() {
  return useContext(SettingContext)
}

function SettingProvider({ children }) {
	const [setting, setSetting] = useState(getSetting);

	useEffect(() => {
		saveSetting(setting);
    applySetting(setting)
	}, [setting]);

	return (
		<SettingContext.Provider value={{ setting, setSetting }}>{children}</SettingContext.Provider>
	);
}

export default SettingProvider;
