import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Paperclip, Mic, Send } from 'lucide-react';
import './ChatPage.css';

const ChatPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      content: 'Köleniz olayım efendim. Hayranım size. Elimden geleni yapacağım. Size yardım etmek istiyorum. Size on numara gezi planlayacağım. Nasıl bir gezi istiyorsunuz?'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [showRecommendation, setShowRecommendation] = useState(false);
  const messagesEndRef = useRef(null);

  const suggestedTags = ['Deniz ve plaj', 'Tarih ve kültür', 'Doğa ve yürüyüş'];

  useEffect(() => {
    // Add initial message from landing page if exists
    if (location.state?.initialMessage) {
      const newMessage = {
        id: Date.now(),
        type: 'user',
        content: location.state.initialMessage
      };
      setMessages(prev => [...prev, newMessage]);
      
      // Simulate AI response after user message
      setTimeout(() => {
        const aiResponse = {
          id: Date.now() + 1,
          type: 'ai',
          content: "Harika seçim, Mehmet! Antalya'da 5 günlük bir gezi planlamak için birkaç sorum olacak:\n\n• Nereden hareket edeceksiniz? istanbul'dan mı?\n\n• Kaç kişi seyahat edeceksiniz? Yanınızda başka çiftler var mı?\n\n• Gezi tarihleri kesin mi? Hangi tarihler arasında planlıyorsunuz?\n\n• Gezi amacınız nedir? Tatil, romantik kaçamak, macera, yoksa başka bir şey mi?\n\nBu bilgilerle size tam size göre bir Antalya gezisi planlayabilirim!"
        };
        setMessages(prev => [...prev, aiResponse]);
      }, 1000);
    }
  }, [location.state]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      const newMessage = {
        id: Date.now(),
        type: 'user',
        content: inputValue
      };
      setMessages(prev => [...prev, newMessage]);
      setInputValue('');

      // Simulate AI generating trip recommendation
      setTimeout(() => {
        setShowRecommendation(true);
        const recommendationMessage = {
          id: Date.now() + 1,
          type: 'recommendation',
          content: {
            title: '5 Günlük Antalya Deniz ve Romantizm Turu',
            description: "Mehmet, 10-15 Eylül arasında Antalya'da 2 çift için deniz, romantizm ve aktivitelerle dolu 5 günlük bir plan hazırladım.\nKonaklama için Kaleiçi'nde Hotel Mille Kaleiçi seçildi, ayrıca Pamukkale turu, spa deneyimi, mozaik atölyesi ve özel yat turu gibi aktiviteler var.\nPlanı nasıl buldun? Mesela, yat turunu akşamüstü gün batımı turu olarak değiştirmek ister misin?",
            image: 'https://images.unsplash.com/photo-1544737151-6e4b1999c3d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
          }
        };
        setMessages(prev => [...prev, recommendationMessage]);
      }, 2000);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const handleOpenPlan = () => {
    navigate('/trip-detail');
  };

  return (
    <div className="chat-page">
      {/* Header */}
      <div className="chat-header">
        <div className="brand-title">ENUYGUN</div>
        <div className="page-title">Seyahat Planlayıcı</div>
      </div>

      {/* Messages Container */}
      <div className="messages-container">
        <div className="messages-list">
          {messages.map((message) => (
            <div key={message.id} className={`message ${message.type}`}>
              {message.type === 'ai' && (
                <div className="ai-message">
                  <div className="message-content">{message.content}</div>
                </div>
              )}
              {message.type === 'user' && (
                <div className="user-message">
                  <div className="message-content">{message.content}</div>
                </div>
              )}
              {message.type === 'recommendation' && (
                <div className="recommendation-message">
                  <div className="trip-card">
                    <div className="trip-header">
                      <div className="trip-icon">✈️</div>
                      <span>Trip</span>
                    </div>
                    <div className="trip-content">
                      <img src={message.content.image} alt="Trip" className="trip-image" />
                      <div className="trip-info">
                        <h3 className="trip-title">{message.content.title}</h3>
                        <button className="open-button" onClick={handleOpenPlan}>
                          Open
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="ai-message">
                    <div className="message-content">{message.content.description}</div>
                  </div>
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="chat-input-area">
        <div className="suggested-tags">
          {suggestedTags.map((tag, index) => (
            <button key={index} className="tag-button">
              {tag}
            </button>
          ))}
        </div>
        
        <div className="input-wrapper">
          <input
            type="text"
            placeholder="Gezin için düzenleme öner..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            className="chat-input"
          />
          <div className="input-icons">
            <Paperclip className="input-icon" size={24} />
            <div className="icon-group">
              <Mic className="input-icon" size={24} />
              <button 
                className="send-button"
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
              >
                <Send className="send-icon" size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;

