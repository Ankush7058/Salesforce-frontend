function Loader({ title, subtitle }) {
  return (
    <div className="loader-wrap">
      <div className="spinner"></div>

      <div>
        <div className="loading-title">{title}</div>
        <div className="loading-sub">{subtitle}</div>
      </div>
    </div>
  );
}

export default Loader;