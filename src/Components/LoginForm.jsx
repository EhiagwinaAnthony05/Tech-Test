 import React, {useState} from "react";
 import { X } from "lucide-react";


 const Spinner = () => (
     <div className="loading-spinner">
         <div className="spinner"></div>
     </div>
 );


 const LoginForm = ({ onLogin, onClose,  }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');


    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Login form submitted');
        setLoading(true);
        setError('');

        try {
            const response = await fetch('https://dummyjson.com/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username: 'kminchelle', // Using demo credentials
                    password: '0lelplR',
                })
            });

            if (!response.ok) {
                throw new Error('Login failed');
            }

             // const user = await response.json();
             // console.log('Login successful:', user);

            // Call the onLogin handler passed from parent
            // if (typeof onLogin === 'function') {
            //     onLogin(user);
            // } else {
            //     console.error('onLogin is not a function:', onLogin);
            // }

              const user = await response.json();
            onLogin(user);
        } catch (err) {
            setError('Invalid credentials. Please try again.');
        } finally {
            setLoading(false);
        }
    };
     //
     // const handleClose = () => {
     //     console.log('Login form closing');
     //     if (typeof onClose === 'function') {
     //         onClose();
     //     } else {
     //         console.error('onClose is not a function:', onClose);
     //     }
     // };
     //
      const handleOverlayClick = (e) => {
     //     // Only close if clicking the overlay, not the form itself
         if (e.target === e.currentTarget) {
             handleClose();
          }
      };


    return (
        // <div className="modal-overlay" onClick={onClose}>
            <div className="modal-overlay" onClick={handleOverlayClick}>

            <div className="login-form" onClick={e => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>
                    <X size={20} />
                </button>

                <h2>Hello!</h2>
                <p>Log in to your account</p>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email*</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password*</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                        />
                    </div>

                    <div className="form-options">
                        <label className="checkbox">
                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                            />
                            Remember me
                        </label>
                    </div>

                    {error && <div className="error-text">{error}</div>}

                    <button type="submit" className="login-btn" disabled={loading}>
                        {loading ? <Spinner /> : 'Log in'}
                    </button>

                    <a href="#" className="forgot-password">Forgot password?</a>

                    <p className="register-link">
                        Don't have an account? <a href="#">Register</a>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default LoginForm;