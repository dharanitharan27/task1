import { NDKEvent } from '@nostr-dev-kit/ndk';
export interface ParsedLivestreamEvent {
    dTag: string;
    title?: string;
    summary?: string;
    image?: string;
    streamingUrl?: string;
    recordingUrl?: string;
    starts?: number;
    ends?: number;
    status: LivestreamStatus;
    currentParticipants?: number;
    totalParticipants?: number;
    participants: Participant[];
    relays?: string[];
    hashtags: string[];
}
export interface Participant {
    pubkey: string;
    relay?: string;
    role?: string;
    proof?: string;
}
/**
 * Valid livestream status values
 */
export type LivestreamStatus = 'planned' | 'live' | 'ended';
/**
 * Validate and normalize a livestream status value
 * @param statusValue Raw status value from event tag
 * @returns Valid status or 'planned' as default
 */
export declare function validateStatus(statusValue: string | undefined): LivestreamStatus;
/**
 * Parse a kind:30311 livestream event into a structured ParsedLivestreamEvent object
 * @param event NDKEvent of kind 30311
 * @returns ParsedLivestreamEvent with all extracted data
 * @throws Error if required 'd' tag is missing
 */
export declare function parseLivestreamEvent(event: NDKEvent): ParsedLivestreamEvent;
/**
 * Find the host participant from a parsed livestream event
 * @param parsedLivestream Parsed livestream event
 * @returns Host participant or undefined if not found
 */
export declare function findHostParticipant(parsedLivestream: ParsedLivestreamEvent): Participant | undefined;
/**
 * Extract unique participant pubkeys from a parsed livestream event
 * @param parsedLivestream Parsed livestream event
 * @returns Array of unique participant pubkeys
 */
export declare function getUniqueParticipantPubkeys(parsedLivestream: ParsedLivestreamEvent): string[];
/**
 * Check if video should be loading based on livestream status and streaming URL
 * @param parsedLivestream Parsed livestream event
 * @returns true if video should be loading (status is 'live' and streamingUrl exists)
 */
export declare function shouldVideoBeLoading(parsedLivestream: ParsedLivestreamEvent | null): boolean;
/**
 * Get a user-friendly error message from a MediaError
 * @param error MediaError object or null/undefined
 * @returns User-friendly error message string
 */
export declare function getVideoErrorMessage(error: MediaError | null | undefined): string;
