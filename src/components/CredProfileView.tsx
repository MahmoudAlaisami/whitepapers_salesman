import React, { useState, useEffect } from "react";
import { Button, Input, Popconfirm, Space } from "antd";
import SalesmanData from "./SalesmanData";
import UserProfileViewAntdConfig from "./UserProfileViewAntdConfig";
import { useAuth } from "../utils/AuthProvider";
import styles from "../styles/credprofileview.module.css";

const CredProfileView = ({ creditor, constants, onEdit }) => {
  const [canEdit, setCanEdit] = useState(false);
  const [_creditor, setCreditor] = useState({ ...creditor });
  const [isEdited, setIsEdited] = useState(false);
  const [isUserDataVisible, setIsUserDataVisible] = useState(false);
  const { adminState } = useAuth();

  useEffect(()=> {
    setCreditor({...creditor})
    if (_creditor.age = null) return _creditor.age = "";
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[creditor]);

  const handleSubmit = async () => {
    if(!isEdited) return setCanEdit(false);
    const { user, _id } = formatUser(_creditor);

    onEdit(user, _id, "Edit");
    setCanEdit(false);
    setIsEdited(false);
  };

  const handleCancel = () => {
    setCreditor({...creditor});
    setCanEdit(false);
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setCreditor((prev) => ({
      ...prev,
      [id]: value,
    }));
    setIsEdited(true)
  };

  const handleEditToggle = () => {
    if (!creditor.username) return;
    setCanEdit(!canEdit);
  };

  const confirmDelete = () => {
    // const hideLoading = message.loading("loading");
    const { user, _id } = formatUser(_creditor);
    user.is_deleted = true;
    onEdit(user, _id, "Delet");
    // hideLoading();
  }

  const handleCloseUserData = () => {
    setIsUserDataVisible(false)
  }
console.log('.... -creditor',_creditor, creditor);

  return (
    <div className={styles.container}>
      <UserProfileViewAntdConfig>
        {/* Header */}
        <div className={styles.headerContainer}>
          <div className={styles.header}>
            <div>{constant(adminState)} Info</div>
            <span onClick={handleEditToggle} className={canEdit ? styles.activeEdit : ""}>
              EDIT
            </span>
          </div>
          <div className={styles.headerBottomLine}></div>
        </div>
        {/* Body */}
        {creditor.username && (
          <div className={styles.formContainer}>
            <div className={styles.form}>
              <div>
                <div>
                  <label htmlFor="username">Username</label>
                  <Input id="username" value={_creditor.username} disabled={!canEdit} onChange={handleChange} />
                </div>
                <div>
                  <label htmlFor="firstName">FirstName</label>
                  <Input id="firstName" value={_creditor.firstName} disabled={!canEdit} onChange={handleChange} />
                </div>
                <div>
                  <label htmlFor="lastName">LastName</label>
                  <Input id="lastName" value={_creditor.lastName} disabled={!canEdit} onChange={handleChange} />
                </div>
                <div>
                  <label htmlFor="gender">Gender</label>
                  <Input id="gender" value={_creditor.gender} disabled={!canEdit} onChange={handleChange} />
                </div>
                <div>
                  {!canEdit &&
                  <Popconfirm
                    title="Warning"
                    description="Are you sure to delete this salesman?"
                    onConfirm={confirmDelete}
                    // okText="Confirm"
                  >
                    <Button danger type="text" className={styles.deleteButton}>Delete {constant(adminState)}</Button>
                  </Popconfirm> }
                </div>
              </div>
              <div>
                <div>
                  <label htmlFor="age">Age</label>
                  <Input id="age" value={_creditor.age} disabled={!canEdit} onChange={handleChange} />
                </div>
                <div>
                  <label htmlFor="email">Email</label>
                  <Input id="email" value={_creditor.email} disabled={!canEdit} onChange={handleChange} />
                </div>
                <div>
                  <label htmlFor="phone">Phone</label>
                  <Input id="phone" value={_creditor.phone} disabled={!canEdit} onChange={handleChange} />
                </div>
                <div>
                  <label htmlFor="address">Address</label>
                  <Input id="address" value={_creditor.address} disabled={!canEdit} onChange={handleChange} />
                </div>
                <div>
                  {!canEdit && adminState && <Space>
                    <Button className={styles.getDataButton} onClick={()=>setIsUserDataVisible(true)}>
                    Get {constant(adminState)}'s Data
                    </Button>
                    <SalesmanData salesman={creditor} isModalVisible={isUserDataVisible} closeModal={handleCloseUserData}/>
                  </Space>}
                </div>
              </div>
            </div>
            {canEdit && <div className={styles.formActions}>
              <Button onClick={handleCancel} className={styles.actionButton} type="dashed">Cancel</Button>
              <Button onClick={handleSubmit} className={styles.actionButton} type="primary">submit</Button>
            </div>}
          </div>
        )}
        {!creditor.username && (
          <div className={styles.emptyView}>{constants.emptyView}</div>
        )}
      </UserProfileViewAntdConfig>
    </div>
  );
};

export default CredProfileView;

const constant = (adminState) => {
  if (adminState) return "Salesman";
  return "Creditor";
}

const formatUser = (_user) => {
  const { __v, _id, created_at, last_modified, ...user } = _user
  if (user.age === "" ) user.age = null;
  console.log('.... formatted User',user);
  return { user, _id }
}