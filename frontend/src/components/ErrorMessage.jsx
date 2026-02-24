export default function ErrorMessage({ message, onRetry }) {
    return (
        <div className="error-box" role="alert">
            <p>⚠️ {message}</p>
            {onRetry && (
                <button className="btn btn-ghost" onClick={onRetry}>
                    Try Again
                </button>
            )}
        </div>
    );
}
