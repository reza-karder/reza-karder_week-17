import clsx from "clsx";
import { THEME_COLORS } from "../../../constants/theme";
import SettingBlock from "./SettingBlock";
import styles from "./ColorsBlock.module.css";

function ColorsBlock() {
	return (
		<SettingBlock title="THEME COLOR">
			<div className={styles.color_buttons_container}>
				{THEME_COLORS.map((colors) => (
					<button
						key={colors[400]}
						data-color={colors[400]}
						className={clsx(styles.color_button)}
					></button>
				))}
			</div>
		</SettingBlock>
	);
}

export default ColorsBlock;
