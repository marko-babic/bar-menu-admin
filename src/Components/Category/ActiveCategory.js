import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const ActiveCategory = (props) => {
  const [item, setItem] = useState(props.item);
  const { t } = useTranslation();

  const handleNameChange = (event) => {
    const updatedTranslations = {
      ...item.translations,
      [props.locale]: {
        ...item.translations[props.locale],
        name: event.target.value
      }
    };

    const updatedItem = {
      ...item,
      translations: updatedTranslations
    };

    setItem(updatedItem);
  };

  const handleIndexChange = (event) => {
    setItem({
      ...item,
      index: parseInt(event.target.value)
    });
  }

  const handleShowChange = () => {
    setItem(prevItem => {
      return {
        ...prevItem,
        show: !prevItem.show
      }
    });
  }

  const handleStyleChange = (event) => {
    setItem({
      ...item,
      style: event.target.value
    });
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    
    if (item.id) {
      props.updateItem(event, item)
    } else {
      props.addItem(event, item)
    }
  }

  return (
    <div className="is-flex is-justify-content-center">
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label className="label" htmlFor="position">{t('labels.position')}</label>
          <div className="control">
            <input type="number" id="position" onChange={handleIndexChange} value={item.index} className="input" />
          </div>
        </div>
        <div className="field">
          <label className="label" htmlFor="name">{t('labels.name')}</label>
          <div className="control">
            <input type="text" id="name" onChange={handleNameChange} value={item.translations[props.locale].name} className="input" />
          </div>
        </div>
        <div className="field">
          <label className="label" htmlFor="style">{t('labels.style')}</label>
          <div className="control">
            <input type="text" id="style" onChange={handleStyleChange} value={item.style} className="input" />
          </div>
        </div>
        <div className="field">
          <label className="label" htmlFor="show">{t('labels.show')}</label>
          <input type="checkbox" id="show" onChange={handleShowChange} checked={item.show} className="checkbox" />
        </div>

        <div className="field is-flex is-justify-content-center">
          <button className="button is-primary" type='submit'> {t('actions.save')} </button>
        </div>
      </form>
    </div>
  );
}

export default ActiveCategory;
