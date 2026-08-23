import { useSetting } from "../../../context/SettingContext";
import SwitchBtn from "../../common/SwitchBtn";
import styles from "./ListBehaviorBlock.module.css";
import SettingBlock from "./SettingBlock";

function ListBehaviorBlock() {
	const { setting, setSetting } = useSetting();

	const handleSwitch = () => {
		setSetting((prevValues) => ({ ...prevValues, showRecents: !prevValues.showRecents }));
	};

	return (
		<SettingBlock title="LIST BEHAVIOR">
			<div className={styles.list_option_container}>
				<div>
					<p className={styles.list_options__title}>Show Recently Added</p>
					<p className={styles.list_option__desc}>Show the contacts added in last 10 days</p>
				</div>
				<SwitchBtn onSwitch={handleSwitch} isActive={setting.showRecents} />
			</div>
		</SettingBlock>
	);
}

export default ListBehaviorBlock;
