import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
      errorInfo: null,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    this.setState({
      error,
      errorInfo,
    });
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="flex min-h-screen items-center justify-center bg-canvas p-5">
          <div className="w-full max-w-xl rounded-2xl border border-line p-8">
            <h1 className="type-heading text-ink">This page didn&apos;t load</h1>
            <p className="mt-3 text-ink-soft">
              Something went wrong while loading the page. Reload to try again.
            </p>
            {this.state.error && (
              <details className="mt-6 rounded-lg bg-mist p-4">
                <summary className="cursor-pointer text-sm font-semibold text-ink">Error details</summary>
                <pre className="mt-2 overflow-auto text-xs text-ink-soft">
                  {this.state.error.toString()}
                  {this.state.errorInfo?.componentStack}
                </pre>
              </details>
            )}
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-6 rounded-lg bg-ink px-5 py-3 font-semibold text-canvas transition-colors hover:bg-ink/90"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

