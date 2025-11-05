export interface BirdObservation {
    speciesCode: string;
    comName: string;
    sciName: string;
    locId: string; // all caps is deprecated
    locName: string;
    obsDt: string;
    howMany: number;
    lat: number;
    lng: number;
    obsValid: boolean;
    obsReviewed: boolean;
    locationPrivate: boolean;
    subId?: string;
}

export interface ActionError {
    error: string;
    message: string;
}

export interface ActionSuccess<T> {
    data: T;
    error?: never;
}

export type ActionResult<T> = ActionSuccess<T> | ActionError;

export interface RegionSearchParams {
    regionCode: string;
    back?: number;
    maxResults?: number;
}
