import React from "react";
import styles from "../styles/listitem.module.css";
import { LoadingOutlined } from "@ant-design/icons";

const ListItems = ({ creditors = [], selectCreditor, selectedCreditor, loading, constants }) => {
  const handleSelectCreditor = (creditor) => {
    selectCreditor(creditor);
  };
  // console.log(".... listItems", creditors);

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingContainer}>
          <LoadingOutlined className={styles.loadingIcon} />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {Array.isArray(creditors) ?
        creditors.map((creditor, index) => (
          <div
            className={
              creditor === selectedCreditor
                ? `${styles.innerContainer} ${styles.selectedCreditor}`
                : styles.innerContainer
            }
            key={index}
            onClick={() => handleSelectCreditor(creditor)} // () => selectCreditor(creditor) @TODO: change it to this and test it
          >
            <div>{creditor.username}</div>
          </div>
        ))
      :
      (
        <div className={styles.noCreditorsContainer}>{constants.emptyList}</div>
      )}
    </div>
  );
};

export default ListItems;
