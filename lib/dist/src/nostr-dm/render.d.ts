import { Theme } from '../common/types';
export interface RenderDmOptions {
    theme: Theme;
    recipientNpub: string | null;
    recipientName: string | null;
    recipientPicture: string | null;
    message: string;
    isLoading: boolean;
    isFinding: boolean;
    isError: boolean;
    errorMessage: string;
    isSent: boolean;
}
export declare function renderDm({ theme, recipientNpub, recipientName, recipientPicture, message, isLoading, isFinding, isError, errorMessage, isSent, }: RenderDmOptions): string;
export declare function getDmStyles(theme: Theme): string;
