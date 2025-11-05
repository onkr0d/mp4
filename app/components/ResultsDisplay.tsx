import { BirdCard } from './BirdCard';
import type { BirdObservation } from '../types';

interface ResultsDisplayProps {
    observations: BirdObservation[];
    regionCode: string;
}

/**
 * Grid of bird cards
 */
export function ResultsDisplay({ observations, regionCode }: ResultsDisplayProps) {
	if (observations.length === 0) {
		return null;
	}

	return (
		<div>
			<div className="mb-4">
				<h2 className="text-xl font-bold text-gray-900">
                    Found {observations.length} {observations.length === 1 ? 'Bird' : 'Birds'}
				</h2>
				<p className="text-sm text-gray-600">Region: {regionCode.toUpperCase()}</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
				{observations.map((obs, index) => (
					<BirdCard key={`${obs.speciesCode}-${obs.obsDt}-${index}`} observation={obs} />
				))}
			</div>
		</div>
	);
}

