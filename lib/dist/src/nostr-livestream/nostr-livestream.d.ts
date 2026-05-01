import { NDKEvent, NDKUserProfile } from '@nostr-dev-kit/ndk';
import { NostrEventComponent } from '../base/event-component/nostr-event-component';
import { NCStatus } from '../base/base-component/nostr-base-component';
import { ParsedLivestreamEvent } from './livestream-utils';
export default class NostrLivestream extends NostrEventComponent {
    protected parsedLivestream: ParsedLivestreamEvent | null;
    protected participantProfiles: Map<string, any>;
    protected hostProfile: NDKUserProfile | null;
    protected hostPubkey: string | null;
    protected participantsStatus: {
        set: (s: NCStatus, e?: string) => void;
        get: () => NCStatus;
    };
    private participantsLoadSeq;
    constructor();
    static get observedAttributes(): string[];
    connectedCallback(): void;
    /**
     * NostrLivestream requires naddr (addressable events) only.
     */
    protected requiresNaddr(): boolean;
    /** Base class functions */
    protected onStatusChange(_status: NCStatus): void;
    protected onEventReady(event: NDKEvent): void;
    /**
     * Check if event and author are ready
     * @returns true if both event and author are ready
     */
    private isEventAndAuthorReady;
    /**
     * Override updateHostClasses to only check eventStatus and authorStatus,
     * not participantsStatus (which doesn't affect overall component state)
     */
    protected updateHostClasses(): void;
    private parseLivestreamEvent;
    private loadParticipantProfiles;
    attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void;
    /**
     * Reset all livestream-specific state when naddr changes
     * This ensures old data doesn't persist while new data is loading
     */
    private resetLivestreamState;
    /**
     * Handle click on the livestream component - opens zap.stream
     */
    private onLivestreamClick;
    /**
     * Handle click on author info - opens njump.me profile
     */
    private onAuthorClick;
    /**
     * Attach delegated event listeners for video player and click handlers
     */
    private attachDelegatedListeners;
    protected renderContent(): void;
}
