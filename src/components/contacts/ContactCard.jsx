import clsx from "clsx";
import Avatar from "../common/Avatar";
import styles from "./ContactCard.module.css";

function ContactCard({
	color,
	name,
	isFavorite,
	phone,
	email,
	active,
	onActive,
	id,
	selected,
	setSelectedContacts,
	selectMode,
	updateContact,
}) {
	const handleSelect = () => {
		if (selected) {
			setSelectedContacts((prevValues) => prevValues.filter((value) => value !== id));
		} else {
			setSelectedContacts((prevValues) => [...prevValues, id]);
		}
	};

	const stopPropagation = (event) => event.stopPropagation();

	const toggleFavorite = (event) => {
		stopPropagation(event);
		updateContact(id, { isFavorite: !isFavorite });
	};

	return (
		<li
			className={clsx(styles.card, active && styles.active, selectMode && styles.selecting_mode)}
			onClick={onActive}
		>
			<input
				type="checkbox"
				className={styles.select_input}
				onChange={handleSelect}
				checked={selected}
				onClick={stopPropagation}
			/>

			<div className={styles.card__content}>
				<Avatar name={name} size="md" color={color} />
				<div>
					<div className={styles.conetnt__name_wrapper}>
						<p className={styles.content__name}>{name}</p>
						{isFavorite && <i className="fa-solid fa-star"></i>}
					</div>
					<span className={styles.content__phone}>{phone}</span>
				</div>
			</div>

			<div className={styles.card__actions}>
				<a
					href={`tel:+98${phone.slice(1)}`}
					className={styles.action__button}
					onClick={stopPropagation}
				>
					<i className="fa-solid fa-phone"></i>
				</a>
				<a
					href={`mailto:${email}`}
					disabled={!email}
					className={styles.action__button}
					onClick={stopPropagation}
				>
					<i className="fa-solid fa-envelope"></i>
				</a>
				<button className={styles.action__button} onClick={toggleFavorite}>
					<i
						className={clsx(
							isFavorite && styles.favorite,
							isFavorite ? "fa-solid" : "fa-regular",
							"fa-star"
						)}
					></i>
				</button>
			</div>
		</li>
	);
}

export default ContactCard;
