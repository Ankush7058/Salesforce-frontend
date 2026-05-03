import ToggleSwitch from "./ToggleSwitch";

function RuleRow({ rule, toggleRule }) {
  return (
    <tr>
      <td>{rule.ValidationName}</td>
      <td style={{ width: 90 }}>
        <ToggleSwitch
          active={rule.Active}
          onClick={() => toggleRule(rule.Id, rule.Active)}
        />
      </td>
    </tr>
  );
}

export default RuleRow;