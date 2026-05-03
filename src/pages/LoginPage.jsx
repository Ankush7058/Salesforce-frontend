import { useState } from "react";
import Header from "../components/Header";

function LoginPage({ setScreen }) {
  const [showYellow, setShowYellow] = useState(true);
  const [showBlue, setShowBlue] = useState(true);

  const handleLogin = () => {
    setScreen("oauthLoading");

    setTimeout(() => {
      window.location.href = "https://salesforce-7ghb.onrender.com/login";
    }, 800);
  };

  return (
    <>
      <Header />

      <div className="container">
        <h1 className="title">Salesforce Switch</h1>

        <p className="description">
          This tool provides an interface to easily enable and disable components
          in your Salesforce Org - Workflows, Triggers and Validation Rules. Very
          useful when doing data migrations and needing to disable certain
          automation.
        </p>

        <p className="description">
          None of your organisation information or data is captured or kept from
          running this tool.
        </p>

        {showYellow && (
          <div className="notice yellow-notice">
            <button className="notice-close" onClick={() => setShowYellow(false)}>
              ×
            </button>

            <div>
              Help keep <b>Salesforce Switch</b> free! Please donate to support
              development and Heroku running costs. Any value is appreciated!
            </div>

            <button className="notice-donate">Donate</button>
          </div>
        )}

        {showBlue && (
          <div className="notice blue-notice">
            <button className="notice-close" onClick={() => setShowBlue(false)}>
              ×
            </button>

            <b>Note:</b> This application uses multiple API calls to your
            Salesforce Org to retrieve metadata and execute the logic it needs to
            run. Each Salesforce Org has a 24 hour limit of API calls it can
            make, and may break other integrations if you exceed this limit.
          </div>
        )}

        <div className="form-row">
          <label>Environment</label>

          <select>
            <option>Production</option>
            <option>Sandbox</option>
          </select>

          <button className="orange-btn" onClick={handleLogin}>
            LOGIN
          </button>
        </div>
      </div>
    </>
  );
}

export default LoginPage;