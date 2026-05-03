function UserInfo({ onLogout, onGetMetadata }) {
  return (
    <div className="user-box">
      <div className="user-title">Logged in as:</div>

      <div className="user-info">
        <b>Username:</b>
        <span>Salesforce User</span>

        <b>Organisation:</b>
        <span>Developer Edition</span>
      </div>

      <div className="action-row">
        <button className="orange-btn" onClick={onLogout}>
          LOGOUT
        </button>

        <button className="orange-btn" onClick={onGetMetadata}>
          GET METADATA
        </button>
      </div>
    </div>
  );
}

export default UserInfo;