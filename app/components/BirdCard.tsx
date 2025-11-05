import type { BirdObservation } from '../types';

interface BirdCardProps {
  observation: BirdObservation;
}

/**
 * Card to display a bird observation
 */
export function BirdCard({ observation }: BirdCardProps) {
	const formatDate = (dateStr: string) => {
		const date = new Date(dateStr);
		return date.toLocaleDateString('en-US', {
			month: 'short',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
		});
	};

	return (
		<div className="bg-white rounded-lg shadow p-4 hover:shadow-md transition-shadow">
			<div className="flex justify-between items-start mb-2">
				<h3 className="text-lg font-bold text-gray-900">{observation.comName}</h3>
				{observation.howMany > 0 && (
					<span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded">
						{observation.howMany}
					</span>
				)}
			</div>

			<p className="text-sm italic text-gray-600 mb-3">{observation.sciName}</p>

			<div className="space-y-1 text-sm text-gray-600">
				<p className="truncate">📍 {observation.locName}</p>
				<p>📅 {formatDate(observation.obsDt)}</p>
			</div>
		</div>
	);
}
