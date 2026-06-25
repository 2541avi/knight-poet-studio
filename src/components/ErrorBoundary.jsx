import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          height: '100vh',
          width: '100vw',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#FDFDFD',
          color: '#262626',
          fontFamily: 'Georgia, serif',
          padding: '0 64px',
          textAlign: 'center',
        }}>
          <h1 style={{ fontWeight: 400, letterSpacing: '0.15em', fontSize: '2rem', marginBottom: '24px' }}>
            Something went wrong
          </h1>
          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 300,
            fontSize: '0.9rem',
            color: '#737373',
            marginBottom: '16px',
            maxWidth: '480px',
          }}>
            The story encountered an unexpected error. Please try reloading the page.
          </p>
          {this.state.error && (
            <p style={{
              fontFamily: 'monospace',
              fontSize: '0.8rem',
              color: '#a1a1aa',
              marginBottom: '32px',
              maxWidth: '480px',
              wordBreak: 'break-word',
            }}>
              {this.state.error.message}
            </p>
          )}
          <button
            onClick={this.handleReset}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 300,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              fontSize: '0.85rem',
              background: 'none',
              border: 'none',
              color: '#262626',
              cursor: 'pointer',
              padding: '14px 28px',
            }}
          >
            [ Try Again ]
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
