import React, { useState } from 'react';

const Login = ({ onLogin }) => {
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const username = formData.get('username');
    const password = formData.get('password');

    if (username !== 'Dr clearwell') {
      setError('Enter correct username.');
      return;
    }

    if (password !== 'faithful') {
      setError('Incorrect password. Try again.');
      return;
    }

    onLogin();
  };

  return (
    <main id="login-page">
      <form id="login-form" onSubmit={handleSubmit} onChange={() => setError('')}>
        <h1>Clearwell</h1>
        <p>Sign in to continue to Hospital desk.</p>
        <label htmlFor="login-username">Username</label>
        <input id="login-username" name="username" type="text" autoComplete="username" required />
        <label htmlFor="login-password">Password</label>
        <input id="login-password" name="password" type="password" autoComplete="current-password" required />
        {error && <p id="login-error" role="alert">{error}</p>}
        <button id="login-button" type="submit">Log in</button>
      </form>
    </main>
  );
};

export default Login;
