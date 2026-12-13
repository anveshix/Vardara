import React, { Component } from 'react';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  declare props: ErrorBoundaryProps;
  declare setState: (state: Partial<ErrorBoundaryState>) => void;
  state: ErrorBoundaryState = { hasError: false, errorMessage: '' };

  constructor(props: ErrorBoundaryProps) {
    super(props);
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected rendering error occurred.',
    };
  }

  componentDidCatch(error: Error, info: { componentStack?: string }) {
    console.error('Verdara ErrorBoundary caught:', error, info?.componentStack);
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-parchment flex items-center justify-center p-6 font-nunito">
          <div className="max-w-md w-full bg-white rounded-2xl border border-linden shadow-lg p-6 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
              <AlertTriangle size={28} />
            </div>
            <h1 className="font-caveat text-3xl font-bold text-pine">
              Something went off-trail
            </h1>
            <p className="text-xs sm:text-sm text-pine/80 font-medium leading-relaxed">
              Verdara hit an unexpected issue while rendering this view. Your saved course progress is safe.
            </p>
            {this.state.errorMessage && (
              <div className="text-[11px] font-mono bg-parchment/80 border border-linden rounded-lg p-2.5 text-pine/70 break-words">
                {this.state.errorMessage}
              </div>
            )}
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={this.handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-moss hover:bg-pine text-white text-xs font-bold cursor-pointer transition-colors"
              >
                <RefreshCw size={14} /> Try Again
              </button>
              <a
                href="/"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-parchment hover:bg-linden/50 text-pine border border-linden text-xs font-bold transition-colors"
              >
                <Home size={14} /> Return Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
