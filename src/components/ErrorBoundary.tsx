import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('UI ErrorBoundary caught an error:', error, info);
  }

  private handleReset = () => {
    this.setState({ hasError: false, message: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-canvas p-6">
          <div className="ledger-card max-w-md p-6">
            <div className="flex items-center gap-2.5 text-signal-quarantine">
              <AlertTriangle className="h-5 w-5" />
              <h2 className="type-h2 text-ink-primary">Workspace encountered an error</h2>
            </div>
            <p className="type-body mt-2 text-ink-secondary">
              {this.state.message || 'An unexpected rendering issue occurred. Reset to resume.'}
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="mt-4 inline-flex items-center gap-2 rounded-control bg-brand px-3.5 py-2 text-[13px] font-medium text-white transition hover:bg-[#0055AA]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset workspace
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

