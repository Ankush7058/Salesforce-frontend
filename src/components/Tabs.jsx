function Tabs({ activeTab, setActiveTab }) {
  const tabs = [
    { id: "validation", label: "Validation Rules" },
    { id: "workflow", label: "Workflows" },
    { id: "flows", label: "Process Flows" },
    { id: "triggers", label: "Triggers" },
  ];

  return (
    <div className="tabs">
      {tabs.map((tab) => (
        <div
          key={tab.id}
          className={`tab ${activeTab === tab.id ? "active" : ""}`}
          onClick={() => setActiveTab(tab.id)}
        >
          {tab.label}
        </div>
      ))}
    </div>
  );
}

export default Tabs;