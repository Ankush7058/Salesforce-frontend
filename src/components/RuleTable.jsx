import BulkActions from "./BulkActions";
import RuleRow from "./RuleRow";

function RuleTable({ rules, toggleRule, toggleAll }) {
  return (
    <>
      <div className="object-header">
        <div className="object-name">Account</div>
        <BulkActions toggleAll={toggleAll} />
      </div>

      <table className="rules-table">
        <tbody>
          {rules.map((rule) => (
            <RuleRow key={rule.Id} rule={rule} toggleRule={toggleRule} />
          ))}
        </tbody>
      </table>
    </>
  );
}

export default RuleTable;