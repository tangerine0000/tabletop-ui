import { Component, type ErrorInfo, type ReactNode } from "react";
export interface ErrorBoundaryProps {
    onErrorFallback?: (error: Error, info: ErrorInfo) => void;
    fallback?: ReactNode;
    children: ReactNode;
}
interface State {
    hasError: boolean;
}
export declare class ErrorBoundary extends Component<ErrorBoundaryProps, State> {
    state: State;
    static getDerivedStateFromError(): State;
    componentDidCatch(error: Error, info: ErrorInfo): void;
    render(): ReactNode;
}
export {};
//# sourceMappingURL=ErrorBoundary.d.ts.map