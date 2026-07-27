import "./adminComponents.css";

function PageHeader({
  title,
  subtitle,
  buttonText,
  onButtonClick,
  buttonIcon,
}) {
  return (
    <div className="page-header">
      <div className="page-header-left">
        <h1>{title}</h1>

        {subtitle && (
          <p>{subtitle}</p>
        )}
      </div>

      {buttonText && (
        <button
          className="primary-btn"
          onClick={onButtonClick}
        >
          {buttonIcon && (
            <span className="btn-icon">
              {buttonIcon}
            </span>
          )}

          {buttonText}
        </button>
      )}
    </div>
  );
}

export default PageHeader;