export default function Card({ children, className = '' }) {
  return (
    <div className={`card ${className}`}>
      {children}
    </div>
  );
}

export function CardBody({ children, className = '' }) {
  return (
    <div className={`card-body ${className}`}>
      {children}
    </div>
  );
}

export function CardFooter({ children }) {
  return (
    <div className="card-footer">
      {children}
    </div>
  );
}

export function CardBadge({ children, variant = '' }) {
  return (
    <span className={`card-badge ${variant === 'gray' ? 'card-badge--gray' : ''}`}>
      {children}
    </span>
  );
}

export function CardTitle({ children }) {
  return (
    <h3 className="card-title">{children}</h3>
  );
}

export function CardProgressBar({ progresso }) {
  return (
    <div className="card-progress-bar">
      <div
        className="card-progress-fill"
        style={{ width: `${progresso}%` }}
      >
        {progresso > 10 ? `${progresso}%` : ''}
      </div>
    </div>
  );
}
