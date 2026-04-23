import "./PageModal.css";

function PageModal({
  isOpen,
  title,
  onClose,
  children,
  onSubmit,
  note,
  submitLabel,
  submitDisabled = false,
  submitButtonType = "submit",
  closeLabel = "Close",
  formLayoutClassName = "row g-3",
}) {
  if (!isOpen) return null;

  const useFormLayout = typeof onSubmit === "function" || Boolean(submitLabel) || Boolean(note);

  const content = useFormLayout ? (
    <>
      <form onSubmit={onSubmit}>
        <div className={formLayoutClassName}>{children}</div>
      </form>

      {note ? (
        <small className="page-muted d-block mt-3">{note}</small>
      ) : null}

      <div className="d-flex justify-content-end gap-2 mt-3">
        {submitLabel ? (
          <button
            type={submitButtonType}
            className="btn btn-primary btn-sm"
            disabled={submitDisabled}
          >
            {submitLabel}
          </button>
        ) : null}
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm"
          onClick={onClose}
        >
          {closeLabel}
        </button>
      </div>
    </>
  ) : (
    children
  );

  return (
    <div
      className="page-modal-overlay"
      role="presentation"
    >
      <div
        className="card border-0 page-modal-card"
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="mb-0 page-text">{title}</h5>
            <button
              type="button"
              className="btn-close page-modal-close-btn"
              aria-label="Close"
              onClick={onClose}
            />
          </div>

          {content}
        </div>
      </div>
    </div>
  );
}

export default PageModal;
