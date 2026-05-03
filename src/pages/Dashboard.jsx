import { useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import Tabs from "../components/Tabs";
import RuleTable from "../components/RuleTable";
import Modal from "../components/Modal";

function Dashboard({ setScreen, rules, setRules }) {
  const [originalRules, setOriginalRules] = useState(
    JSON.parse(JSON.stringify(rules))
  );
  const [activeTab, setActiveTab] = useState("validation");
  const [modalType, setModalType] = useState(null);

  const toggleRule = (id, currentStatus) => {
    setRules(
      rules.map((rule) =>
        rule.Id === id ? { ...rule, Active: !currentStatus } : rule
      )
    );
  };

  const toggleAll = (value) => {
    setRules(rules.map((rule) => ({ ...rule, Active: value })));
  };

  const rollback = () => {
    setRules(JSON.parse(JSON.stringify(originalRules)));
  };

  const deployChanges = async () => {
    setModalType("processing");

    try {
      for (const rule of rules) {
        const originalRule = originalRules.find((item) => item.Id === rule.Id);

        if (!originalRule || originalRule.Active !== rule.Active) {
          await axios.patch(`https://salesforce-7ghb.onrender.com/validation-rules/${rule.Id}`, {
            active: rule.Active,
          });
        }
      }

      setOriginalRules(JSON.parse(JSON.stringify(rules)));

      setTimeout(() => {
        setModalType("complete");
      }, 1200);
    } catch (error) {
      console.error(error);
      alert("Deployment failed. Please try again.");
      setModalType(null);
    }
  };

  const logout = () => {
    setScreen("login");
  };

  return (
    <>
      <Header />

      <div className="container">
        <h1 className="title">Salesforce Switch</h1>

        <p className="description">
          This tool provides an interface to easily enable and disable components
          in your Salesforce Org - Workflows, Triggers and Validation Rules.
        </p>

        <div className="alert alert-blue">
          Use the Off/On switches and the Enable All/Disable All buttons to
          specify what you want to activate and deactivate for your Org. Once
          ready, click Deploy to apply the changes to your Org.
        </div>

        <div className="user-title">Salesforce User (Developer Edition)</div>

        <div className="action-row">
          <button className="orange-btn" onClick={logout}>
            LOGOUT
          </button>
        </div>

        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

        <div className="center-actions">
          <button className="secondary-btn" onClick={rollback}>
            ROLLBACK TO ORIGINAL
          </button>

          <button className="blue-btn" onClick={deployChanges}>
            DEPLOY CHANGES
          </button>
        </div>

        {activeTab === "validation" && (
          <RuleTable
            rules={rules}
            toggleRule={toggleRule}
            toggleAll={toggleAll}
          />
        )}

        {activeTab !== "validation" && (
          <p style={{ marginTop: 30 }}>
            Only Validation Rules are required for this assignment.
          </p>
        )}
      </div>

      {modalType && (
        <Modal type={modalType} onClose={() => setModalType(null)} />
      )}
    </>
  );
}

export default Dashboard;