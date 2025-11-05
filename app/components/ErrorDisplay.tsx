interface ErrorDisplayProps {
    error: string;
    message: string;
}

/**
 * Error display
 */
export function ErrorDisplay({ error, message }: ErrorDisplayProps) {
	return (
		<div className="bg-red-50 border border-red-200 rounded-lg p-4">
			<h3 className="text-red-800 font-bold mb-1">{error}</h3>
			<p className="text-red-700 text-sm">{message}</p>
		</div>
	);
}
