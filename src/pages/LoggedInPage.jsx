import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header";

function LoggedInPage({ setScreen, setRules }) {
  const [user, setUser] = useState({
    username: "Salesforce User",
    organization: "Developer Edition",
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("https://salesforce-7ghb.onrender.com/me");
        setUser(res.data);
      } catch (error) {
        console.log("User info not found");
      }
    };

    fetchUser();
  }, []);

  const handleGetMetadata = async () => {
    setScreen("metadataLoading");

    try {
      const res = await axios.get("https://salesforce-7ghb.onrender.com/validation-rules");

      setTimeout(() => {
        setRules(res.data);
        setScreen("dashboard");
      }, 1200);
    } catch (error) {
      alert("Error fetching metadata. Please login again.");
      setScreen("login");
    }
  };

  const handleLogout = () => {
    setScreen("login");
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

        <div className="user-box">
          <div className="user-title">Logged in as:</div>

          <div className="user-info">
            <b>Username:</b>
            <span>{user.username}</span>

            <b>Organisation:</b>
            <span>{user.organization}</span>
          </div>

          <div className="action-row">
            <button className="orange-btn" onClick={handleLogout}>
              LOGOUT
            </button>

            <button className="orange-btn" onClick={handleGetMetadata}>
              GET METADATA
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default LoggedInPage;