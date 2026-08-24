import SORT_OPTIONS from "../../constants/sortOptions";
import styles from "./ContactsPanel.module.css";
import ContactsBlock from "./ContactsBlock";
import RecentContactsBlock from "./RecentContactsBlock";
import { useSetting } from "../../context/SettingContext";
import { useState } from "react";

function ContactsPanel() {
	const { setting } = useSetting();
	const [sort, setSort] = useState("name-a-z");

	return (
		<aside className={styles.contacts_panel}>
			<div className={styles.sort_block}>
				<h4 className={styles.sort__title}>All Contacts</h4>
				<select
					name="sort"
					id="sort"
					className={styles.sort__select}
					value={sort}
					onChange={(event) => setSort(event.target.value)}
				>
					{SORT_OPTIONS.map((option) => (
						<option key={option.value} value={option.value}>
							{option.label}
						</option>
					))}
				</select>
			</div>

			{setting.showRecents && <RecentContactsBlock />}
			<ContactsBlock sort={sort} />
		</aside>
	);
}

export default ContactsPanel;
