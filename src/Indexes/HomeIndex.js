import React from 'react';
import Sidebar from './Sidebar.js';
import { useTranslation } from 'react-i18next';

const HomeIndex = () => {
    const { t } = useTranslation();

    return (
        <>
            <aside className="sidebar">
                <Sidebar />
            </aside>
            <main className="main-content">
                <div className="box has-text-centered">
                    <p className="title is-4">{t('home.title')}</p>
                    <p className="subtitle is-6">{t('home.subtitle')}</p>
                </div>
            </main>
        </>
    );
};

export default HomeIndex;
