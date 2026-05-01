import { NDKUser, NDKUserProfile } from '@nostr-dev-kit/ndk';
export interface RenderProfileBadgeOptions {
    isLoading: boolean;
    isError: boolean;
    errorMessage?: string;
    userProfile: NDKUserProfile | null;
    ndkUser: NDKUser | null;
    showNpub: boolean;
    showFollow: boolean;
}
export declare function renderProfileBadge({ isLoading, isError, errorMessage, userProfile, ndkUser, showNpub, showFollow }: RenderProfileBadgeOptions): string;
