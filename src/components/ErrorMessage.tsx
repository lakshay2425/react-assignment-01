import "./ErrorMessage.css";

interface ErrorMessageProps {
  message: string;
}

export default function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className="error-banner">
      <span className="error-icon">⚠</span>
      <p>{message}</p>
    </div>
  );
}
