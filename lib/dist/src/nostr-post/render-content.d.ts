import { ContentItem } from './parse-text';
import { NDKEvent } from '@nostr-dev-kit/ndk';
export declare function renderContent(content: ContentItem[]): string;
export declare function replaceEmbeddedPostPlaceholders(shadowRoot: ShadowRoot | null, embeddedPosts: Map<string, NDKEvent>, event: NDKEvent | null, nostrService: any): Promise<void>;
export declare function renderEmbeddedPostContent(noteId: string, embeddedPosts: Map<string, NDKEvent>, event: NDKEvent | null, nostrService: any): Promise<string>;
