import styles from "./Avatar.module.css";
import clsx from "clsx";

function Avatar({ name, size = "sm" }) {
	const firstLetters = name.split(" ").map((value) => value[0]);
	const avatarLabel = firstLetters.join(" ").toUpperCase();

	return <span className={clsx(styles.avatar, styles[size])}>{avatarLabel}</span>;
}

export default Avatar;
