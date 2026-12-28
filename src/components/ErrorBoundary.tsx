import React from 'react';
import { RotateCcw } from 'lucide-react';
import { AppIcon } from './VisualAssets';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error.message || 'Something unexpected went wrong.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('SMARTSTUDY ErrorBoundary:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7F9FC] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center">
            <div className="flex justify-center mb-4">
              <AppIcon size="xl" className="shadow-sm ring-1 ring-slate-200" />
            </div>
            <h1 className="text-xl font-bold text-[#0B2545] mb-2">Let’s reload this screen</h1>
            <p className="text-sm text-slate-600 mb-6">
              We hit a brief hiccup while loading SMARTSTUDY. Your saved lessons and progress are safe.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F3A73] text-white text-sm font-semibold hover:bg-[#0B2E5C] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Reload SMARTSTUDY
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
