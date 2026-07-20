import React, { useState } from 'react';
import  Defaults  from '../Helpers/Defaults';
import Sidebar from './Sidebar.js';
import { useTranslation } from 'react-i18next';

const PreviewIndex = () => {
  const [language, setLanguage] = useState(Defaults().locale());
  const [category, setCategory] = useState('food');
  const { t } = useTranslation();

  const getUrl = () => {
    return `${process.env.REACT_APP_PREVIEW_ENDPOINT}/${language}/${category}`;
  }

  function getLanguageButtonStyle(lang) {
    return language === lang ? 'button is-link' : 'button is-light';
  }

  function getCategoryButtonStyle(cat) {
    return category === cat ? 'button is-link' : 'button is-light';
  }

  return (
    <>
      <aside className="sidebar">
        <Sidebar />
      </aside>
      <main className="main-content">
        <div className="main-header" style={{ justifyContent: 'center' }}>
          <div className="buttons has-addons">
            <button className={getLanguageButtonStyle('en')} onClick={() => setLanguage('en')}>
              EN
            </button>
            <button className={getLanguageButtonStyle('sl')} onClick={() => setLanguage('sl')}>
              SL
            </button>
          </div>
          <div className="buttons has-addons">
            <button className={getCategoryButtonStyle('food')} onClick={() => setCategory('food')}>
            {t('labels.food')}
            </button>
            <button className={getCategoryButtonStyle('drinks')} onClick={() => setCategory('drinks')}>
            {t('labels.drinks')}
            </button>
          </div>
        </div>
        <div className="main-row" style={{ justifyContent: 'center' }}>
          <div className="box">
            <iframe title="Menu preview" width="780px" height="1200px" src={getUrl()} />
          </div>
        </div>
      </main>
    </>
  );
}

export default PreviewIndex;
