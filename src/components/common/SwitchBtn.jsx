import clsx from "clsx";
import styles from "./SwitchBtn.module.css";

function SwitchBtn({ isActive, onSwitch }) {
	return (
		<button
			className={clsx(styles.switch_btn, isActive && styles.active)}
			onClick={onSwitch}
		></button>
	);
}


export default SwitchBtn