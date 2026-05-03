function ToggleSwitch({ active, onClick }) {
  return (
    <div className={`toggle ${active ? "on" : "off"}`} onClick={onClick}>
      <span>{active ? "ON" : "OFF"}</span>
    </div>
  );
}

export default ToggleSwitch;