import { NCStatus } from '../base/base-component/nostr-base-component';
import { NostrUserComponent } from '../base/user-component/nostr-user-component';
import { NDKUser, NDKUserProfile } from '@nostr-dev-kit/ndk';
/**
 * NostrProfileBadge
 * =================
 * UI component (extends `NostrUserComponent`) that renders a compact user badge
 * with avatar/name/nip05 and optional npub + follow button.
 *
 * Observed attributes
 * - `show-npub`   — boolean-like attribute to display the masked npub + copy
 * - `show-follow` — boolean-like attribute to display the follow button
 *
 * Events
 * - `nc:status`         — (from base) status changes for connection/user
 * - `nc:user`           — emitted when user & profile are ready (from parent)
 * - `nc:profile_badge`  — fired on badge click (detail: `NDKUserProfile | null`);
 *                         default action opens `https://njump.me/<nip05|npub>`
 *
 * Note: Follow button placement to be improved in future versions
 */
export default class NostrProfileBadge extends NostrUserComponent {
    /** Lifecycle methods */
    static get observedAttributes(): string[];
    connectedCallback(): void;
    attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void;
    /** Base class functions */
    protected onStatusChange(_status: NCStatus): void;
    protected onUserReady(_user: NDKUser, _profile: NDKUserProfile | null): void;
    /** Private functions */
    private onProfileClick;
    private attachDelegatedListeners;
    protected renderContent(): void;
}
