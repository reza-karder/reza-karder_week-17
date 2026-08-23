import clsx from "clsx";
import { THEME_COLORS } from "../../../constants/theme";
import SettingBlock from "./SettingBlock";
import styles from "./ColorsBlock.module.css";
import { useSetting } from "../../../context/SettingContext";

function ColorsBlock() {
	const { setting, setSetting } = useSetting();

	const handleChange = (themeColor) => {
    setSetting(prevValue => ({...prevValue, themeColor}))
  };

	return (
		<SettingBlock title="THEME COLOR">
			<div className={styles.color_buttons_container}>
				{THEME_COLORS.map((colors) => (
					<button
						key={colors[400]}
						data-color={colors[400]}
            onClick={() => handleChange(colors)}
						className={clsx(
							styles.color_button,
							setting.themeColor[400] === colors[400] && styles.selected
						)}
					></button>
				))}
			</div>
		</SettingBlock>
	);
}

export default ColorsBlock;
