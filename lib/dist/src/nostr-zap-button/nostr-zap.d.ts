import { NostrUserComponent } from '../base/user-component/nostr-user-component';
import { NCStatus } from '../base/base-component/nostr-base-component';
/**
 * <nostr-zap-button>
 * Attributes:
 *   - npub | pubkey | nip05   (required) : Nostr user to zap
 *   - relays          (optional) : comma-separated relay URLs
 *   - theme           (optional) : "light" | "dark" (default light)
 *   - text            (optional) : custom text (default "Zap")
 *   - amount          (optional) : pre-defined zap amount in sats
 *   - default-amount  (optional) : default zap amount in sats (default 21)
 *   - url             (optional) : URL to send zap to (enables URL-based zaps)
 *
 *  TODO: Doesn't yet support dynamic updates of attributes.
 */
export default class NostrZap extends NostrUserComponent {
    protected zapActionStatus: {
        set: (s: NCStatus, e?: string) => void;
        get: () => NCStatus;
    };
    protected zapListStatus: {
        set: (s: NCStatus, e?: string) => void;
        get: () => NCStatus;
    };
    private totalZapAmount;
    private cachedZapDetails;
    private cachedAmountDialog;
    constructor();
    connectedCallback(): void;
    static get observedAttributes(): string[];
    attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void;
    disconnectedCallback(): void;
    /** Base class functions */
    protected onStatusChange(_status: NCStatus): void;
    protected onUserReady(_user: any, _profile: any): void;
    /** Protected methods */
    protected validateInputs(): boolean;
    /** Private functions */
    private handleZapClick;
    private handleHelpClick;
    private handleZappersClick;
    private attachDelegatedListeners;
    private updateZapCount;
    protected renderContent(): void;
}
