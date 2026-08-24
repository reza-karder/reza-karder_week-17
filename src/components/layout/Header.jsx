import Button from "../common/Button";
import styles from "./Header.module.css";
import Input from "../common/Input";
import clsx from "clsx";
import SettingsModal from "../modals/setting-modal/SettingsModal";
import { useState } from "react";
import ContactFormModal from "../modals/ContactFormModal";

function Header() {
	const [isSettingModalOpen, setIsSettingModalOpen] = useState(false);
	const [isContactModalOpen, setIsContactModalOpen] = useState(false);

	return (
		<header className={styles.header}>
			<div className={styles.header__left}>
				<h3 className={styles.header__title}>Contact App</h3>
				<Input
					icon={<i className="fa-solid fa-magnifying-glass"></i>}
					className={styles.search_input}
					type="search"
					name="search"
					placeholder="Search name, phone, email..."
				/>
			</div>

			<div className={styles.header__right}>
				<button className={clsx(styles.favorite_btn)}>
					<i className="fa-regular fa-star"></i>
					Favorites
				</button>

				<button className={styles.icon_btn}>
					<i className={clsx("fa-regular fa-sun")}></i>
				</button>

				<button className={styles.icon_btn} onClick={() => setIsSettingModalOpen(true)}>
					<i className="fa-solid fa-gear"></i>
				</button>
				{isSettingModalOpen && (
					<SettingsModal isOpen={isSettingModalOpen} onClose={() => setIsSettingModalOpen(false)} />
				)}

				<Button
					icon={<i className="fa-solid fa-plus"></i>}
					onClick={() => setIsContactModalOpen(true)}
				>
					Add Contact
				</Button>
				{isContactModalOpen && (
					<ContactFormModal
						isOpen={isContactModalOpen}
						onClose={() => setIsContactModalOpen(false)}
					/>
				)}
			</div>
		</header>
	);
}

export default Header;
