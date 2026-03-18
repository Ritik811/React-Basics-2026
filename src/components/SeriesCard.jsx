import styles from "./netflix.module.css";

export const SeriesCard = ({ data }) => {
  const { img_url, name, rating, description, genre, watch_url, cast } = data;
  const styleBtn = {
    padding: "1.2rem 2.4rem",
    border: "none",
    fontSize: "1.6rem",
    backgroundColor: `${rating >= 8.5 ? "#7edce0" : "#f7dc67"}`,
    color: "var(--bg-color)",
  };

  const ratingStyle = rating > 8.5 ? styles['super-hit'] : styles.average;

  return (
    <li className={styles.card}>
      <div className={styles["img-container"]}>
        <img src={img_url} alt="" height="40%" width="100%" />
      </div>
      <div className={styles["main-container"]}>
        <h2>Name: {name}</h2>
        <h2>
          Rating:{" "}
          <span className={`${styles.rating} ${ratingStyle}`}>{rating}</span>
        </h2>
        <p>Summary: {description} </p>
        <p>Genre: {genre}</p>
        <p>cast: {cast}</p>
        <a href={watch_url} target="_blank">
          <button style={styleBtn}>Watch Now</button>
        </a>
      </div>
    </li>
  );
};
