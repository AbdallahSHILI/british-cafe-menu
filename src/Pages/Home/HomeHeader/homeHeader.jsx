import React from "react";
import styles from "./home.module.css";
import HeaderPhoto from "../../../Components/Assets/BritishHeader.jpg";

const HomeHeader = () => {
  return (
    <div className={styles.headerContainer}>
      <img src={HeaderPhoto} alt="British Cafe" className={styles.headerImage} />
    </div>
  );
};

export default HomeHeader;
