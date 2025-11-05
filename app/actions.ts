'use server';

/**
 * This is like Firebase Functions
 */

import type {
	BirdObservation,
	ActionResult,
	RegionSearchParams
} from './types';

const EBIRD_API_BASE = 'https://api.ebird.org/v2';
const API_KEY = process.env.EBIRD_API_KEY;

/**
 * Validate region code format
 */
function validateRegionCode(regionCode: string): { isValid: boolean; errorMessage?: string } {
	if (!regionCode || regionCode.trim().length === 0) {
		return { isValid: false, errorMessage: 'Region code is required' };
	}

	const regionCodeRegex = /^[A-Z]{2}-[A-Z]{2,4}$/;
	if (!regionCodeRegex.test(regionCode.trim())) {
		return {
			isValid: false,
			errorMessage: 'Region code must be in format like US-NY (state/province) or GB-ENG (country-region).'
		};
	}

	return { isValid: true };
}

/**
 * Make eBird API requests
 */
async function ebirdFetch<T>(endpoint: string): Promise<ActionResult<T>> {
	if (!API_KEY) {
		return {
			error: 'Configuration Error',
			message: 'eBird API key is not configured. Please add EBIRD_API_KEY to your .env.local file.',
		};
	}

	try {
		const response = await fetch(`${EBIRD_API_BASE}${endpoint}`, {
			headers: {
				'X-eBirdApiToken': API_KEY,
			},
			// wtf caching is fire
			next: { revalidate: 300 },
		});

		if (!response.ok) {
			if (response.status === 404) {
				return {
					error: 'Not Found',
					message: 'The requested region or location was not found. Please check your input.',
				};
			}
			if (response.status === 429) {
				return {
					error: 'Rate Limit Exceeded',
					message: 'Too many requests. Please try again later.',
				};
			}
			return {
				error: 'API Error',
				message: `Failed to fetch data: ${response.statusText}`,
			};
		}

		const data = await response.json();
		return { data };
	} catch (error) {
		console.error('eBird API Error:', error);
		return {
			error: 'Network Error',
			message: 'Failed to connect to eBird API. Please check your internet connection.',
		};
	}
}

/**
 * Get recent bird observations for a specific region
 */
export async function getRecentObservations(
	params: RegionSearchParams
): Promise<ActionResult<BirdObservation[]>> {
	const { regionCode, back = 14, maxResults = 50 } = params;

	// Validate region code format
	const validation = validateRegionCode(regionCode);
	if (!validation.isValid) {
		return {
			error: 'Invalid Input',
			message: validation.errorMessage!,
		};
	}

	const queryParams = new URLSearchParams({
		back: back.toString(),
		maxResults: maxResults.toString(),
	});

	return ebirdFetch<BirdObservation[]>(
		`/data/obs/${regionCode}/recent?${queryParams}`
	);
}

/**
 * Get recent notable bird observations in a region
 */
export async function getNotableObservations(
	params: RegionSearchParams
): Promise<ActionResult<BirdObservation[]>> {
	const { regionCode, back = 14, maxResults = 50 } = params;

	// Validate region code format
	const validation = validateRegionCode(regionCode);
	if (!validation.isValid) {
		return {
			error: 'Invalid Region Code',
			message: validation.errorMessage!,
		};
	}

	const queryParams = new URLSearchParams({
		back: back.toString(),
		maxResults: maxResults.toString(),
	});

	return ebirdFetch<BirdObservation[]>(
		`/data/obs/${regionCode}/recent/notable?${queryParams}`
	);
}


