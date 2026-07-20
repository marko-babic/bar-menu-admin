import React from 'react';
import Client  from '../Infrastructure/Http/Client';
import Sidebar from './Sidebar.js';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';

const PublishIndex = () => {
  const { t } = useTranslation();

  const publish = async () => {
    try {
      await Client.publishMenu();
      toast.success(t('responses.success'));
    } catch (error) {
      toast.success(t('responses.error'));
    }
  }

  return (
    <>
      <aside className="sidebar">
        <Sidebar />
      </aside>
      <main className="main-content">
        <div className="box has-text-centered">
          <button className="button is-primary is-medium" onClick={publish}>{t('actions.publish_menu')}</button>
        </div>
      </main>
    </>
  );
}

export default PublishIndex;
