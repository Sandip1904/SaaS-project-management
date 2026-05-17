import { Component } from 'react';

export class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <div className="h-screen flex items-center justify-center text-red-500">Something went wrong.</div>;
    }
    return this.props.children;
  }
}