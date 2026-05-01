import { DialogComponent } from '../base/dialog-component/dialog-component';
import { ZapDetails } from './zap-utils';
/**
 * Modal dialog for displaying individual zap details (zappers).
 *
 * Shows a list of all zaps received by a user with:
 * - Zap amount
 * - Zap date (relative time)
 * - Zap author's name
 * - Zap author's profile picture
 * - Clickable links to author profiles via njump.me
 */
export interface OpenZappersModalParams {
    zapDetails: ZapDetails[];
    theme?: 'light' | 'dark';
    relays?: string[];
}
/**
 * Inject zappers dialog content styles into document head
 * Prevents duplicate injection by checking for existing styles
 */
export declare const injectZappersDialogStyles: (theme?: "light" | "dark") => void;
/**
 * Opens the zappers dialog showing individual zap details
 */
export declare function openZappersDialog(params: OpenZappersModalParams): Promise<DialogComponent>;
