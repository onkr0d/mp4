'use client';

import { useState } from 'react';
import { getNotableObservations } from '../actions';
import { PageLayout } from '../components/PageLayout';
import { SearchForm } from '../components/SearchForm';
import { ResultsDisplay } from '../components/ResultsDisplay';
import { ErrorDisplay } from '../components/ErrorDisplay';
import { LoadingSpinner } from '../components/LoadingSpinner';
import type { BirdObservation } from '../types';

export default function NotablePage() {
	const [regionCode, setRegionCode] = useState('');
	const [observations, setObservations] = useState<BirdObservation[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<{ error: string; message: string } | null>(null);

	const handleSearch = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!regionCode.trim()) {
			setError({
				error: 'Invalid Input!',
				message: 'Please enter a region code',
			});
			return;
		}

		setLoading(true);
		setError(null);
		setObservations([]);

		const result = await getNotableObservations({ regionCode: regionCode.trim() });
		setLoading(false);

		if ('data' in result) {
			setObservations(result.data);
			if (result.data.length === 0) {
				setError({
					error: 'No Results',
					message: 'No notable birds found. Try a different region.',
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
			title="Notable Observations"
			subtitle="Discover rare and unusual birds"
			linkHref="/"
			linkText="All Birds"
		>
			<SearchForm
				regionCode={regionCode}
				onRegionCodeChange={setRegionCode}
				onSubmit={handleSearch}
				loading={loading}
				buttonText="Search Notable Birds"
			/>

			{loading && <LoadingSpinner message="Searching for notable birds..." />}
			{error && !loading && <ErrorDisplay error={error.error} message={error.message} />}
			{!loading && !error && observations.length > 0 && (
				<ResultsDisplay observations={observations} regionCode={regionCode} />
			)}
		</PageLayout>
	);
}
