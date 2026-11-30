import React, { useRef, useState } from 'react';
import './InstagramStory.css';
import logo from './assets/logo.png';
import defaultPhoto from './assets/tort.jpg';
import { toJpeg } from 'html-to-image';

const InstagramStory = () => {
  const storyRef = useRef(null);
  const [blur, setBlur] = useState(5);
  const [brightness, setBrightness] = useState(0.3); 
  const [photo, setPhoto] = useState(defaultPhoto); 

  const menuItems = [
    'Бенто Наполеон з вишнею',
    'Бенто Медівник з яблуком та корицею',
    'Бенто Снікерс',
    'Бенто Морквяний з макадамієвою карамеллю',
    'Бенто Малиновий йогурт',
    'Бенто Шоко-смородина або вишня',
    'Бенто Кокос-банан',
    'Бенто Манго-маракуйя',
  ];

  const downloadImage = () => {
    if (storyRef.current === null) return;

    toJpeg(storyRef.current, { quality: 0.95 })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = 'instagram-story.jpg';
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result); 
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={handlePhotoChange} />
      <div ref={storyRef} className="instagram-story">
        <img 
          src={photo} 
          alt="story background" 
          className="story-image" 
          style={{ filter: `blur(${blur}px) brightness(${brightness})` }} 
        />
        <div className="overlay">
          <div className="menu-text">
            <img src={logo} alt="Logo" className="logo" />
            <ul className="menu-list">
              {menuItems.map((item, index) => (
                <li key={index} className="menu-item">
                  ~ {item}
                </li>
              ))}
            </ul>
            <p className="note">
              *всі тортики можуть бути в більших розмірах
            </p>
          </div>
        </div>
      </div>
      <div className="controls">
        <label>
          Розмитість:
          <input 
            type="range" 
            min="0" 
            max="20" 
            value={blur} 
            onChange={(e) => setBlur(e.target.value)} 
          />
          <span>{Math.round((blur / 20) * 100)}%</span> 
        </label>
        <label>
          Яскравість:
          <input 
            type="range" 
            min="0" 
            max="2" 
            step="0.1" 
            value={brightness} 
            onChange={(e) => setBrightness(e.target.value)} 
          />
          <span>{Math.round((brightness / 2) * 100)}%</span> 
        </label>
      </div>
      <button onClick={downloadImage} className="download-button">
        Зберегти як картинку
      </button>
    </div>
  );
};

export default InstagramStory;
