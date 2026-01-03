import React from 'react';
import './Welcome.css';
import { useNavigate } from 'react-router-dom'; // 🔹 For navigation

const Welcome = () => {
  const navigate = useNavigate(); // 🔹 React Router hook

  const goToSuggestPage = () => {
    navigate('/suggest'); // 🔹 Navigate to /suggest route
  };

  return (
    <section className="section" id="welcome">
      <div className="welcome-container">
        <h1>🎉 Welcome to Our Party!</h1>
        <p>Let the crowd choose the music, vibe together, and make this night unforgettable!</p>

        <div className="highlights">
          <h2>🔥 Party Highlights</h2>
          <ul>
            <li>🎶 Top DJ Mixes Live</li>
            <li>🕺 Dance Floor Challenges</li>
            <li>🍹 Signature Party Cocktails</li>
            <li>📸 Capture Memories with Friends</li>
          </ul>
        </div>

        <div className="mini-playlist">
          <h2>🎵 Current Playlist</h2>
          <ol>
            <li>“Beat It” – Michael Jackson</li>
            <li>“Uptown Funk” – Bruno Mars</li>
            <li>“Levitating” – Dua Lipa</li>
            <li>“Blinding Lights” – The Weeknd</li>
            <li>“Shape of You” – Ed Sheeran</li>
          </ol>
        </div>

        <p className="footer-note">
          💡 Tip: Suggest your favorite songs and watch them play live!
        </p>
      </div>

      <button className="scroll-btn" onClick={goToSuggestPage}>
        Start Suggesting Songs 🎵
      </button>
    </section>
  );
};

export default Welcome;
