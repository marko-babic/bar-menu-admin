import { NavLink } from 'react-router-dom';
import React, { useState } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useTranslation } from 'react-i18next';
import Misc from '../Helpers/Misc';

const Sidebar = () => {
  const { t, i18n } = useTranslation();
  const [currentUserLocale, setCurrentUserLocale] = useState(Misc.getCurrentUserLocale());

  const changeAdminLocale = (locale) => {
    if (locale === currentUserLocale) {
      return;
    }
    
    i18n.changeLanguage(locale);
    setCurrentUserLocale(locale);
    Misc.setCurrentUserLocale(locale)
  }

  function getButtonClass(locale) {
    if (locale === currentUserLocale) {
      return 'button is-link is-small is-fullwidth';
    }

    return 'button is-light is-small is-fullwidth';
  }

  function getNavLinkClass({ isActive }) {
    return isActive ? 'button is-link is-fullwidth' : 'button is-light is-fullwidth';
  }

  return (
    <div className="sidebar-content">
      <div className="sidebar-links">
        <NavLink className={getNavLinkClass} to="/food">{t('navigation.food')}</NavLink>
        <NavLink className={getNavLinkClass} to="/drinks">{t('navigation.drinks')}</NavLink>
        <NavLink className={getNavLinkClass} to="/preview">{t('navigation.preview')}</NavLink>
        <NavLink className={getNavLinkClass} to="/publish">{t('navigation.publish')}</NavLink>
        <ToastContainer autoClose={1000} position="top-right" />
      </div>
      <div className="sidebar-language">
        <button className={getButtonClass('sl')} type="button" onClick={() => changeAdminLocale('sl')}>Slo</button>
        <button className={getButtonClass('en')} type="button" onClick={() => changeAdminLocale('en')}>En</button>
      </div>
    </div>
  );
}

export default Sidebar;
