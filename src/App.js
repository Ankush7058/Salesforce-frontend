import React, { useEffect, useState } from "react";
import "./App.css";
import LoginPage from "./pages/LoginPage";
import LoadingPage from "./pages/LoadingPage";
import LoggedInPage from "./pages/LoggedInPage";
import Dashboard from "./pages/Dashboard";

function App() {
  const [screen, setScreen] = useState("login");
  const [rules, setRules] = useState([]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (params.get("login") === "success") {
      setScreen("loggedIn");
      window.history.replaceState({}, "", "/");
    }
  }, []);

  return (
    <>
      {screen === "login" && <LoginPage setScreen={setScreen} />}

      {screen === "oauthLoading" && (
        <LoadingPage
          title="Accessing Salesforce..."
          subtitle="Logging in with OAuth 2.0"
        />
      )}

      {screen === "loggedIn" && (
        <LoggedInPage setScreen={setScreen} setRules={setRules} />
      )}

      {screen === "metadataLoading" && (
        <LoadingPage
          title="Querying metadata"
          subtitle="Building a list of validation rules, workflows and triggers..."
        />
      )}

      {screen === "dashboard" && (
        <Dashboard setScreen={setScreen} rules={rules} setRules={setRules} />
      )}
    </>
  );
}

export default App;