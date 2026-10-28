import React, { Component, ErrorInfo, ReactNode } from 'react';
import { TriangleAlert, RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('KOMA ErrorBoundary caught an error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF7EE] flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white rounded-3xl p-6 border-2 border-black shadow-xl text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#FABE2C] border-2 border-black flex items-center justify-center mx-auto text-black shadow-xs">
              <TriangleAlert className="w-7 h-7 stroke-[2.5]" />
            </div>
            <div>
              <h2 className="text-base font-black text-black">
                Something went wrong
              </h2>
              <p className="text-xs text-stone-600 mt-1">
                An unexpected display error occurred. You can return to the home screen safely.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false });
                window.location.reload();
              }}
              className="w-full py-2.5 px-4 bg-[#FABE2C] hover:bg-[#F2AE1C] border-2 border-black rounded-2xl font-black text-xs text-black shadow-xs active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4 stroke-[2.5]" />
              <span>Reload App</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
