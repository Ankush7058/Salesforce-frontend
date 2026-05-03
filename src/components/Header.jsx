function Header() {
  return (
    <div className="header">
      <div className="brand">
        <div className="logo-box">
          <div className="switch-line orange"></div>
         

          <div className="switch-line gray"></div>
          <div className="logo-name">CONFIG<br />SWITCH</div>
        </div>

        <div className="header-title">Salesforce Toolkit</div>
      </div>

      <div className="header-links">
        <button className="donate-btn">Donate</button>
        <span>Source Code</span>
        <span>@benedwards44</span>
        <span className="info-icon">i</span>
      </div>
    </div>
  );
}

export default Header;