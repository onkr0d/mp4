'use client';

import { useState } from 'react';
import { getRecentObservations } from './actions';
import { PageLayout } from './components/PageLayout';
import { SearchForm } from './components/SearchForm';
import { ResultsDisplay } from './components/ResultsDisplay';
import { ErrorDisplay } from './components/ErrorDisplay';
import { LoadingSpinner } from './components/LoadingSpinner';
import type { BirdObservation } from './types';

export default function HomePage() {
	const [regionCode, setRegionCode] = useState('');
	const [observations, setObservations] = useState<BirdObservation[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<{ error: string; message: string } | null>(null);

	const handleSearch = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!regionCode.trim()) {
			setError({
				error: 'Invalid Input',
				message: 'Please enter a region code',
			});
			return;
		}

		setLoading(true);
		setError(null);
		setObservations([]);

		const result = await getRecentObservations({ regionCode: regionCode.trim() });
		setLoading(false);

		if ('data' in result) {
			setObservations(result.data);
			if (result.data.length === 0) {
				setError({
					error: 'No Results',
					message: 'No birds found for this region. Try a different code.',
				});
			}
		} else {
			setError({
				error: result.error,
				message: result.message,
			});
		}
	};

	return (
		<PageLayout
			title="All Birds"
			subtitle="Discover recent bird observations"
			linkHref="/notable"
			linkText="Notable Birds"
		>
			<SearchForm
				regionCode={regionCode}
				onRegionCodeChange={setRegionCode}
				onSubmit={handleSearch}
				loading={loading}
			/>

			{loading && <LoadingSpinner message="Fetching birds..." />}
			{error && !loading && <ErrorDisplay error={error.error} message={error.message} />}
			{!loading && !error && observations.length > 0 && (
				<ResultsDisplay observations={observations} regionCode={regionCode} />
			)}
		</PageLayout>
	);
}
