function Modal({ type, onClose }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        {type === "processing" && (
          <>
            <div className="modal-title">Processing</div>

            <p>
              Deploying changes. Time will vary depending on number and type of
              components.
            </p>

            <div className="progress-bg">
              <div className="progress-bar"></div>
            </div>
          </>
        )}

        {type === "complete" && (
          <>
            <div className="modal-title">Complete</div>

            <div className="success-box">
              All changes have been successfully deployed.
            </div>

            <div className="modal-footer">
              <button className="close-btn" onClick={onClose}>
                CLOSE
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Modal;