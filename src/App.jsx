
import { useState, useEffect } from "react";
import "./App.css";
import { auth } from "./firebase";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  updateProfile
} from "firebase/auth";

function App() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [isLogin, setIsLogin] = useState(true);
  const [user, setUser] = useState(null);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Check authentication status
  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();

  }, []);

  // Handle registration and login
  const handleSubmit = async (e) => {

    e.preventDefault();
    setMessage("");
    if (!isLogin && name.trim().length < 2) {
  setMessage("Please enter a valid name.");
  return;
}

if (!email.includes("@") || !email.includes(".")) {
  setMessage("Please enter a valid email address.");
  return;
}

    try {

      setLoading(true);

      if (isLogin) {

        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

        setMessage("Login successful!");

      } else {

        if (password.length < 6) {
          setMessage("Password must be at least 6 characters.");
          return;
        }

        if (password !== confirmPassword) {
          setMessage("Passwords do not match.");
          return;
        }

        const userCredential = await createUserWithEmailAndPassword(
  auth,
  email,
  password
);

// Save user's name in Firebase
await updateProfile(userCredential.user, {
  displayName: name
});

// Update React user state
setUser(userCredential.user);

setMessage("Account created successfully!");

      }

    } catch (error) {

  if (error.code === "auth/email-already-in-use") {
    setMessage("This email is already registered.");
  } 
  else if (error.code === "auth/invalid-email") {
    setMessage("Invalid email address.");
  } 
  else if (error.code === "auth/weak-password") {
    setMessage("Password is too weak.");
  } 
  else if (
    error.code === "auth/invalid-credential"
  ) {
    setMessage("Incorrect email or password.");
  } 
  else {
    setMessage("Something went wrong. Please try again.");
  }

}finally {

      setLoading(false);

    }

  };

  // Handle logout
  const handleLogout = async () => {

    try {
      await signOut(auth);
      setMessage("Logged out successfully!");
    } catch (error) {
      setMessage(error.message);
    }

  };

  // Dashboard
  if (user) {

    return (
      <div className="container">

        <div className="form-box">

          <h1>CLOVAR</h1>
          <p className="tagline">LUXURY IN BUDGET</p>

          <h2>Welcome, {user.displayName || "CLOVAR Member"}!</h2>

<p>You are successfully logged in.</p>

<div className="user-info">
  <p><strong>Name:</strong> {user.displayName || "Not available"}</p>

  <p><strong>Email:</strong> {user.email}</p>
</div>

          <button onClick={handleLogout}>
            Logout
          </button>

        </div>

      </div>
    );

  }

  // Login and Registration page
  return (

    <div className="container">

      <div className="form-box">

       <h1 className="font-bold text-[#222222]">
  CLOVAR
</h1>
        <p className="tagline">LUXURY IN BUDGET</p>

        <h2>{isLogin ? "Welcome Back" : "Create Account"}</h2>

        <p>
          {isLogin
            ? "Login to your account"
            : "Join CLOVAR today!"}
        </p>

        <form onSubmit={handleSubmit}>

          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {!isLogin && (
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          )}

          <button type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : isLogin
              ? "Login"
              : "Create Account"}
          </button>

        </form>

        {message && <p className="message">{message}</p>}

        <p className="switch-text">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          <span onClick={() => {
            setIsLogin(!isLogin);
            setMessage("");
          }}>
            {isLogin ? " Sign Up" : " Login"}
          </span>

        </p>

      </div>

    </div>

  );

}

export default App;
