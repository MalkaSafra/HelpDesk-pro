import React from 'react';

const NotFoundPage = () => {
  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      textAlign: 'center',
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
      backgroundColor: '#f9f9f9',
      color: '#333',
      padding: '20px',
    },
    errorCode: {
      fontSize: '120px',
      fontWeight: 'bold',
      margin: '0',
      color: '#ff6b6b',
    },
    title: {
      fontSize: '24px',
      marginBottom: '20px',
    },
    list: {
      listStyleType: 'none',
      padding: '0',
      lineHeight: '1.8',
    },
    button: {
      marginTop: '30px',
      padding: '10px 25px',
      fontSize: '16px',
      backgroundColor: '#4dabf7',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      transition: 'background-color 0.3s',
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.errorCode}>404</h1>
      <h2 style={styles.title}>Oops! Page Not Found 💡</h2>
      
      <p>Looks like you've reached a place where even the internet's GPS gives up.</p>
      
      <div style={{ textAlign: 'center', maxWidth: '400px' }}>
        <strong>What might have happened here?</strong>
        <ul style={styles.list}>
          <li>🏖️ The link decided to go on an indefinite vacation.</li>
          <li>⌨️ You typed too fast and the letters got confused.</li>
          <li>🧦 This page simply doesn't exist, just like socks that come out of the laundry.</li>
        </ul>
      </div>

      <button 
        style={styles.button} 
        onClick={() => window.location.href = '/'}
      >
        Take Me Home 🏠
      </button>
    </div>
  );
};

export default NotFoundPage;