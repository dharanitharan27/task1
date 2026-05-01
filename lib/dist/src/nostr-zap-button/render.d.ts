import { IRenderOptions } from '../base/render-options';
export interface RenderZapButtonOptions extends IRenderOptions {
    isAmountLoading: boolean;
    isSuccess: boolean;
    buttonText: string;
    totalZapAmount: number | null;
    hasZaps?: boolean;
}
export declare function renderZapButton({ isLoading, isError, isSuccess, errorMessage, buttonText, totalZapAmount, isAmountLoading, hasZaps, }: RenderZapButtonOptions): string;
