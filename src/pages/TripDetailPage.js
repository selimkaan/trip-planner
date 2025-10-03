import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, ArrowRight, Plus } from 'lucide-react';
import './TripDetailPage.css';

const TripDetailPage = () => {
  const navigate = useNavigate();

  const tripDetails = {
    title: '5 Günlük Antalya Deniz ve Romantizm Turu',
    dates: '10 - 14 Eyl',
    guests: '4 kişi',
    created: '3 Ekim 2025\'te Oluşturuldu',
    image: 'https://images.unsplash.com/photo-1544737151-6e4b1999c3d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    mapImage: 'https://images.unsplash.com/photo-1577722560665-1c6e0ee2e4d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  };

  const itinerary = [
    {
      id: 1,
      type: 'transportation',
      title: 'Uçuş İstanbul → Antalya',
      duration: '41 dakika',
      price: 'From $115',
      badge: 'Konaklama'
    },
    {
      id: 2,
      type: 'accommodation',
      title: 'Hotel Mille Kaleiçi',
      rating: 'Harika (470 Reviews)',
      price: '$271 gecelik',
      guests: '4 kişi',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      badge: 'Konaklama'
    },
    {
      id: 3,
      type: 'activity',
      title: 'Tekne Turu',
      rating: 'Harika (470 Reviews)',
      price: '$271 per night',
      guests: '4 guests',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      badge: 'Deneyim'
    },
    {
      id: 4,
      type: 'location',
      title: 'Kaleiçi',
      rating: 'Harika (470 Reviews)',
      price: '$271 per night',
      guests: '4 guests',
      image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      badge: 'Mekan'
    }
  ];

  const dayDetails = [
    {
      day: 1,
      date: '10 Sep, 2026',
      title: "Gün 1: Antalya'ya Varış ve Kaleiçi Keşfi",
      description: "İstanbul'dan Antalya'ya 1 saatlik uçuşla varış sonrası Hotel Mille Kaleiçi'ne gidiş"
    },
    {
      day: 2,
      date: '11 Sep, 2026', 
      title: 'Gün 2: Özel Yat Turu ve Deniz Keyfi',
      description: "Antalya'nın berrak sularında denizin keyfini çıkarın ve sıcak denizde arkad"
    }
  ];

  return (
    <div className="trip-detail-page">
      {/* Header */}
      <div className="trip-header">
        <div className="brand-title">ENUYGUN</div>
        <div className="page-title">Seyahat Planlayıcı</div>
      </div>

      {/* Trip Info Card */}
      <div className="trip-info-card">
        <div className="trip-info-content">
          <div className="trip-main-info">
            <h1 className="trip-title">{tripDetails.title}</h1>
            <img src={tripDetails.image} alt="Trip" className="trip-main-image" />
          </div>
          <div className="trip-meta">
            <div className="trip-dates-guests">
              <span>{tripDetails.dates}</span>
              <span className="separator">|</span>
              <span>{tripDetails.guests}</span>
            </div>
          </div>
        </div>
        <div className="trip-created">{tripDetails.created}</div>
      </div>

      {/* Map */}
      <div className="trip-map">
        <img src={tripDetails.mapImage} alt="Trip Map" />
        <div className="map-pins">
          <MapPin className="map-pin" size={24} fill="#DD0505" color="white" />
          <MapPin className="map-pin pin-2" size={24} fill="#DD0505" color="white" />
          <MapPin className="map-pin pin-3" size={24} fill="#DD0505" color="white" />
          <MapPin className="map-pin pin-4" size={24} fill="#DD0505" color="white" />
        </div>
      </div>

      {/* Itinerary */}
      <div className="itinerary-section">
        <div className="section-header">
          <h2>Gezi Planı</h2>
          <div className="destination-tab">
            <div className="destination-number">1</div>
            <span>Antalya</span>
          </div>
        </div>

        <div className="itinerary-content">
          {/* Destination Header */}
          <div className="destination-header">
            <div className="destination-info">
              <div className="destination-circle">1</div>
              <div className="destination-details">
                <span className="destination-name">Antalya, Turkey</span>
                <span className="destination-duration">(Day 1-5)</span>
              </div>
            </div>
            <div className="destination-description">
              <p>Antalya, Türkiye'nin en gözde tatil destinasyonlarından biridir ve Eylül ayında deniz temelli aktiviteler için mükemmel bir</p>
              <span className="read-more">... Daha fazla oku</span>
            </div>
          </div>

          {/* Day Details */}
          {dayDetails.map((day, index) => (
            <div key={day.day} className="day-detail">
              <div className="day-info">
                <p>{day.description}</p>
                <span className="day-date">{day.date}</span>
                <h3>{day.title}</h3>
                <span className="read-more">... Daha fazla oku</span>
              </div>
            </div>
          ))}

          {/* Itinerary Items */}
          {itinerary.map((item, index) => (
            <div key={item.id} className="itinerary-item">
              {index > 0 && <div className="connector-line"></div>}
              
              <div className="item-badge">
                {item.badge}
              </div>
              
              {item.type === 'transportation' ? (
                <div className="transportation-item">
                  <div className="transport-icon">✈️</div>
                  <div className="transport-info">
                    <div className="transport-title">{item.title}</div>
                    <div className="transport-details">{item.duration} | {item.price}</div>
                  </div>
                  <ArrowRight size={16} />
                </div>
              ) : (
                <div className="accommodation-item">
                  <img src={item.image} alt={item.title} className="item-image" />
                  <div className="item-details">
                    <div className="item-rating">{item.rating}</div>
                    <div className="item-price">{item.price}</div>
                    <div className="item-guests">{item.guests}</div>
                    <div className="item-title">{item.title}</div>
                    <ArrowRight size={16} />
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Add Button */}
          <div className="add-item-button">
            <Plus size={20} />
            <span>Ekle</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripDetailPage;

