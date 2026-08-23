import styles from "./SettingBlock.module.css";

function SettingBlock({ title, children }) {
	return (
		<div className={styles.setting_block}>
			<p className={styles.block__title}>{title}</p>
			{children}
		</div>
	);
}

export default SettingBlock;
