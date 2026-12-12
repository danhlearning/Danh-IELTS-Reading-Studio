import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Đã xảy ra sự cố ngoài ý muốn.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('App ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-dvh w-full flex items-center justify-center p-6 bg-[var(--canvas)] text-[var(--ink)]">
          <div className="max-w-md w-full p-6 rounded-3xl bg-[var(--surface)] border border-[var(--line)] shadow-lg space-y-4 text-center">
            <h1 className="font-display text-lg font-extrabold text-[var(--ink)]">
              Ứng dụng gặp sự cố tạm thời
            </h1>
            <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
              Dữ liệu học của bạn vẫn được bảo toàn an toàn. Vui lòng tải lại trang để tiếp tục nhé.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-[44px] px-6 rounded-full bg-[var(--accent)] text-white text-sm font-bold cursor-pointer"
            >
              Tải lại ứng dụng
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
