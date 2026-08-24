import { useContacts } from "../../context/ContactsContext";
import Avatar from "../common/Avatar";
import styles from "./RecentContactsBlock.module.css";

const RECENT_TIME_IN_MS = 1000 * 60 * 60 * 24 * 10;

function RecentContactsBlock() {
	const { contacts, dispatch } = useContacts();
	const recentContacts = contacts.filter(
		(contact) => Date.now() - contact.date < RECENT_TIME_IN_MS
	);

	return (
		<div className={styles.recent_block}>
			<h4 className={styles.recent__title}> RECENTLY ADDED </h4>
			<div className={styles.recent__list}>
				{recentContacts.map((contact) => (
					<RecentContactCard
						key={contact.id}
						name={contact.name}
						color={contact.color}
						onActive={() => dispatch({ type: "SET_ACTIVE_CONTACT_ID", payload: contact.id })}
					/>
				))}
			</div>
		</div>
	);
}

function RecentContactCard({ name, color, onActive }) {
	return (
		<div onClick={onActive} className={styles.recent__contact}>
			<Avatar name={name} color={color} size="sm" />
			<p className={styles.recent__name}>{name}</p>
		</div>
	);
}

export default RecentContactsBlock;
