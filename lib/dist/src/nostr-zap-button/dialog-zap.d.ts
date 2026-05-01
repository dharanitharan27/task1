import { DialogComponent } from '../base/dialog-component/dialog-component';
interface WebLN {
    enable: () => Promise<void>;
    sendPayment: (invoice: string) => Promise<{
        preimage: string;
    }>;
}
declare global {
    interface Window {
        webln?: WebLN;
    }
}
export interface OpenZapModalParams {
    npub: string;
    relays: string;
    cachedDialogComponent?: DialogComponent | null;
    buttonColor?: string;
    theme?: 'light' | 'dark';
    fixedAmount?: number;
    defaultAmount?: number;
    initialAmount?: number;
    anon?: boolean;
    url?: string;
}
export declare const injectCSS: (theme?: "light" | "dark") => void;
/**
 * Opens (or re-opens) the zap modal. Returns the DialogComponent so the caller
 * can cache it between clicks.
 */
export declare function init(params: OpenZapModalParams): Promise<DialogComponent>;
export {};
