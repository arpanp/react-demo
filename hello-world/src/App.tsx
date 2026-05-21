import { Component, type CSSProperties } from 'react';

class HelloWorld extends Component {
  render() {
    return (
      <div style={styles.container}>
        <h1 style={styles.heading}>Hello, World!</h1>
        <p style={styles.subtext}>A React + TypeScript app is running.</p>
      </div>
    );
  }
}

const styles: Record<string, CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    color: '#e0e0e0',
    margin: 0,
  },
  heading: {
    fontSize: '4rem',
    fontWeight: 700,
    letterSpacing: '-0.02em',
    background: 'linear-gradient(90deg, #e96cff, #6cc8ff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    margin: 0,
  },
  subtext: {
    marginTop: '1rem',
    fontSize: '1.1rem',
    color: '#a0aec0',
  },
};

export default HelloWorld;
