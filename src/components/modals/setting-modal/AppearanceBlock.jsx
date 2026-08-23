import { THEMES } from "../../../constants/theme";
import SettingBlock from "./SettingBlock";
import styles from "./AppearanceBlock.module.css";
import clsx from "clsx";
import { useSetting } from "../../../context/SettingContext";

function AppearanceBlock() {
	const { setting, setSetting } = useSetting();

	const handleChangeTheme = (theme) => {
		setSetting((prevValues) => ({ ...prevValues, theme }));
	};

	return (
		<SettingBlock title="APPEARANCE">
			<div className={styles.theme_buttons_container}>
				{THEMES.map((theme) => (
					<button
						key={theme.name}
						className={clsx(styles.theme_button, setting.theme === theme.name && styles.active)}
						onClick={() => handleChangeTheme(theme.name)}
					>
						<i className={theme.iconClassName}></i>
						{theme.label}
					</button>
				))}
			</div>
		</SettingBlock>
	);
}

export default AppearanceBlock;
