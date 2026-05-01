import { NostrUserComponent } from '../base/user-component/nostr-user-component';
import { NCStatus } from '../base/base-component/nostr-base-component';
export default class NostrFollowButton extends NostrUserComponent {
    protected followStatus: {
        set: (s: NCStatus, e?: string) => void;
        get: () => NCStatus;
    };
    private isFollowed;
    static get observedAttributes(): string[];
    connectedCallback(): void;
    protected onStatusChange(): void;
    protected onUserReady(): void;
    /** Event delegation (required by BaseComponent design) */
    private attachDelegatedListeners;
    private handleFollowClick;
    protected renderContent(): void;
}
