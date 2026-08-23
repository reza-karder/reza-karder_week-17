import { THEMES } from "../../../constants/theme";
import SettingBlock from "./SettingBlock";
import styles from "./AppearanceBlock.module.css";
import clsx from "clsx";

function AppearanceBlock() {
	return (
		<SettingBlock title="APPEARANCE">
			<div className={styles.theme_buttons_container}>
				{THEMES.map((theme) => (
					<button key={theme.name} className={clsx(styles.theme_button)}>
						<i className={theme.iconClassName}></i>
						{theme.label}
					</button>
				))}
			</div>
		</SettingBlock>
	);
}

export default AppearanceBlock;
