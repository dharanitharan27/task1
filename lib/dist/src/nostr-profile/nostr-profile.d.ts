import { NCStatus } from '../base/base-component/nostr-base-component';
import { NostrUserComponent } from '../base/user-component/nostr-user-component';
export default class NostrProfile extends NostrUserComponent {
    protected profileStatus: {
        set: (s: NCStatus, e?: string) => void;
        get: () => NCStatus;
    };
    private isStatsLoading;
    private isStatsFollowsLoading;
    private isStatsFollowersLoading;
    private isZapsLoading;
    private stats;
    static get observedAttributes(): string[];
    connectedCallback(): Promise<void>;
    /** Base class functions */
    protected onStatusChange(_status: NCStatus): void;
    protected onUserReady(_user: any, _profile: any): void;
    getUserStats: () => Promise<void>;
    attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void;
    /** Private functions */
    private onProfileClick;
    private attachDelegatedListeners;
    protected renderContent(): void;
}
