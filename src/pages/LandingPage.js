import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Bell, Paperclip, Mic, Send } from 'lucide-react';
import './LandingPage.css';

const LandingPage = () => {
  const [inputValue, setInputValue] = useState('');
  const navigate = useNavigate();

  const handleStartChat = () => {
    if (inputValue.trim()) {
      navigate('/chat', { state: { initialMessage: inputValue } });
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleStartChat();
    }
  };

  return (
    <div className="landing-page">
      {/* Header */}
      <div className="header">
        <div className="greeting">İyi akşamlar!</div>
        <div className="brand-title">ENUYGUN</div>
        <div className="header-icons">
          <Heart className="icon" size={24} />
          <Bell className="icon" size={24} />
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="background-image">
          <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Beautiful landscape" />
        </div>
        
        <div className="content-overlay">
          <div className="main-question">
            Merhaba Selim, bugün nereye gideceksin?
          </div>
          
          <div className="input-container">
            <div className="input-wrapper">
              <input
                type="text"
                placeholder="Seyahat planlamama yardımcı ol"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                className="trip-input"
              />
              <div className="input-icons">
                <Paperclip className="input-icon" size={24} />
                <div className="icon-group">
                  <Mic className="input-icon" size={24} />
                  <button 
                    className="send-button"
                    onClick={handleStartChat}
                    disabled={!inputValue.trim()}
                  >
                    <Send className="send-icon" size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-nav">
        <div className="nav-item active">
          <div className="nav-icon-wrapper">
            <div className="nav-icon active-icon"></div>
          </div>
          <span className="nav-text active">Seyahat Planla</span>
        </div>
        <div className="nav-item">
          <div className="nav-icon-wrapper">
            <div className="nav-icon"></div>
          </div>
          <span className="nav-text">Seyahatlerim</span>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;

