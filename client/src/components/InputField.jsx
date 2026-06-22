export default function InputField({
  label,
  id,
  type = 'text',
  placeholder,
  value,
  onChange,
  erro,
  linkLabel,
  linkHref,
  onLinkClick,
}) {
  return (
    <div>
      <label htmlFor={id}>
        {label}
        {linkLabel && (
          <a
            href={linkHref || '#'}
            onClick={(e) => {
              if (onLinkClick) {
                e.preventDefault();
                onLinkClick();
              }
            }}
          >
            {linkLabel}
          </a>
        )}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
      {erro && <span className="form-error">{erro}</span>}
    </div>
  );
}
