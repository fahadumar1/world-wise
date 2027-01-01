import { NavLink } from "react-router-dom";
import styles from "./CityItem.module.css";
const formatDate = (date) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
const CityItem = ({ city }) => {
  const {
    cityName,
    emoji,
    date,
    id,
    position: { lat, lng },
  } = city;
  return (
    <li>
      <NavLink
        className={({ isActive }) =>
          isActive ? `${styles.cityItem} ${styles["cityItem--active"]}` : styles.cityItem
        }
        to={`${id}?lat=${lat}&lng=${lng}`}
      >
        <span className={styles.emoji}>{emoji}</span>
        <h3 className={styles.name}>{cityName}</h3>
        <time className={styles.date}>({formatDate(date)})</time>
        <button className={styles.deleteBtn}>&times;</button>
      </NavLink>
    </li>
  );
};

export default CityItem;
