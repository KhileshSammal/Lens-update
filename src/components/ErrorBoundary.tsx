import React from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface ErrorBoundaryProps {
  /** Application UI tree protected by this boundary */
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

/**
 * Top-level React ErrorBoundary:
 * Catches unexpected rendering errors anywhere inside its child tree so the app
 * shows a clean recovery card instead of a blank screen.
 */
export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false, message: "" };
  declare props: Readonly<ErrorBoundaryProps>;
  declare setState: (
    state:
      | ErrorBoundaryState
      | Partial<ErrorBoundaryState>
      | ((prevState: Readonly<ErrorBoundaryState>) => ErrorBoundaryState | Partial<ErrorBoundaryState>)
  ) => void;

  // React lifecycle hook invoked when a descendant throws during render
  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    const rawMsg = error instanceof Error ? error.message : String(error);
    return {
      hasError: true,
      message: rawMsg || "An unexpected application error occurred.",
    };
  }

  // Logs the full component stack to help debug runtime failures
  componentDidCatch(error: unknown, info: React.ErrorInfo): void {
    console.error("Application ErrorBoundary caught:", error, info.componentStack);
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      // Unwrap structured JSON errors thrown by handleFirestoreError() into readable text
      let friendlyMsg = this.state.message;
      try {
        const parsed = JSON.parse(this.state.message);
        if (parsed && typeof parsed.error === "string") {
          friendlyMsg = `Database access error (${parsed.operationType || "operation"} on ${parsed.path || "collection"}): ${parsed.error}`;
        }
      } catch {
        // Leave plain error strings untouched
      }

      return (
        <div className="min-h-screen bg-bg text-text-main flex items-center justify-center px-4 py-16">
          <div className="max-w-lg w-full bg-card-bg border border-border-main rounded-2xl p-8 text-center space-y-5 shadow-2xl">
            <div className="w-14 h-14 mx-auto rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-accent">
              <AlertTriangle size={26} />
            </div>
            <h1 className="text-2xl font-serif font-bold text-text-main">
              Something needs attention
            </h1>
            <p className="text-sm text-text-dim font-sans leading-relaxed break-words">
              {friendlyMsg}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: "" });
                window.location.reload();
              }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-amber-300 text-black font-ui font-bold text-xs uppercase tracking-widest rounded-lg transition-colors cursor-pointer"
            >
              <RefreshCw size={14} /> Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
