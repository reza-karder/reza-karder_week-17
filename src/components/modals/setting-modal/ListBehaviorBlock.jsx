import SwitchBtn from "../../common/SwitchBtn";
import styles from "./ListBehaviorBlock.module.css";
import SettingBlock from "./SettingBlock";

function ListBehaviorBlock() {
	return (
		<SettingBlock title="LIST BEHAVIOR">
			<div className={styles.list_option_container}>
				<div>
					<p className={styles.list_options__title}>Show Recently Added</p>
					<p className={styles.list_option__desc}>Show the contacts added in last 10 days</p>
				</div>
				<SwitchBtn/>
			</div>
		</SettingBlock>
	);
}

export default ListBehaviorBlock
