import CityItem from "./CityItem";
import Message from "./Message";
import styles from "./CityList.module.css";
import { cities } from "../../data/cities.json";
const CityList = () => {

  return cities.length ? (
    <ul className={styles.cityList}>
      {cities.map((city) => (
        <CityItem key={city.id} city={city} />
      ))}
    </ul>
  ) : (
    <Message message="Add your first city by clicking on a city on the map" />
  );
};

export default CityList;
