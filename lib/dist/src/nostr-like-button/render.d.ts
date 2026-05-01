import { IRenderOptions } from '../base/render-options';
export interface RenderLikeButtonOptions extends IRenderOptions {
    buttonText: string;
    isLiked: boolean;
    likeCount: number;
    hasLikes?: boolean;
    isCountLoading?: boolean;
    theme?: 'light' | 'dark';
}
export declare function renderLikeButton({ isLoading, isError, errorMessage, buttonText, isLiked, likeCount, hasLikes, isCountLoading, theme, }: RenderLikeButtonOptions): string;
