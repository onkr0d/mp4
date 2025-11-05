interface SearchFormProps {
    regionCode: string;
    onRegionCodeChange: (value: string) => void;
    onSubmit: (e: React.FormEvent) => void;
    loading: boolean;
    buttonText?: string;
}

/**
 * Search form for region code
 */
export function SearchForm({
	regionCode,
	onRegionCodeChange,
	onSubmit,
	loading,
	buttonText = "Search"
}: SearchFormProps) {
	return (
		<div className="bg-white rounded-lg shadow p-6 mb-6">
			<form onSubmit={onSubmit} className="space-y-4">
				<div>
					<label htmlFor="regionCode" className="block text-sm font-medium text-gray-700 mb-2">
                        Region Code
					</label>
					<input
						type="text"
						id="regionCode"
						value={regionCode}
						onChange={(e) => onRegionCodeChange(e.target.value)}
						placeholder="e.g., US-NY, GB-ENG, CA-ON"
						className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-900"
						disabled={loading}
					/>
					<p className="mt-2 text-sm text-gray-500">
                        Examples: US-NY (New York), GB-ENG (England), CA-ON (Ontario)
					</p>
				</div>

				<button
					type="submit"
					disabled={loading}
					className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:cursor-not-allowed"
				>
					{loading ? 'Searching...' : buttonText}
				</button>
			</form>
		</div>
	);
}

