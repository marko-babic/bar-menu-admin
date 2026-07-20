import React, { useState, useEffect, useCallback } from 'react';
import CategoriesList from '../Components/Category/CategoriesList.js';
import ActiveCategory from '../Components/Category/ActiveCategory';
import Client from '../Infrastructure/Http/Client';
import Defaults from '../Helpers/Defaults';
import Misc from '../Helpers/Misc.js';
import LocaleList from '../Components/Misc/LocaleList.js';
import Sidebar from './Sidebar.js';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';

const CategoryIndex = (props) => {
  const [categories, setCategories] = useState([]);
  const [activeItem, setActiveItem] = useState(null);
  const [activeLocale, setActiveLocale] = useState(Defaults().locale());
  const { t } = useTranslation();
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));

  const filterCategories = useCallback((data) => {
    return data.filter((item) => {
      return item.category === props.category;
    });
  }, [props.category]);

  useEffect(() => {
    async function fetchData() {
      const data = await Client.getAllCategories();
      const filteredCategories = filterCategories(data);
      setCategories(filteredCategories);
      setActiveItem(filteredCategories[0] ?? null);
    }
    fetchData();
  }, [filterCategories]);

  function addNewCategoryElement() {
    const category = Defaults().category();
    category.category = props.category;
    category.index = Misc.getLastIndex(categories);

    setActiveItem(category);
    setActiveLocale(Defaults().locale());
  }

  async function updateItem(e, eventItem) {
    e.preventDefault();

    try {
      const category = await Client.patchCategory(eventItem);
      setCategories((prevCategories) =>
        prevCategories.map((category) => {
          if (category.id === eventItem.id) {
            return eventItem;
          }
          return category;
        })
      );
      setActiveItem(category);
      toast.success(t('responses.success'), {});
    } catch (error) {
      toast.error(t('responses.error'), {});
    }
  }

  async function addItem(e, eventItem) {
    e.preventDefault();

    try {
      const category = await Client.createCategory(eventItem);
      setCategories([...categories, category]);
      setActiveItem(category);
      toast.success(t('responses.success'), {});
    } catch (error) {
      toast.error(t('responses.error'), {});
    }
  }

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const sorted = Misc.sortItems(categories);
    const oldIndex = sorted.findIndex((category) => category.id === active.id);
    const newIndex = sorted.findIndex((category) => category.id === over.id);
    const reordered = arrayMove(sorted, oldIndex, newIndex).map((category, index) => ({ ...category, index }));

    const changed = reordered.filter((category) => {
      const original = categories.find((c) => c.id === category.id);
      return original.index !== category.index;
    });

    setCategories(reordered);
    if (activeItem) {
      const updatedActive = reordered.find((category) => category.id === activeItem.id);
      if (updatedActive) setActiveItem(updatedActive);
    }

    try {
      await Promise.all(changed.map((category) => Client.patchCategory(category)));
      toast.success(t('responses.success'), {});
    } catch (error) {
      toast.error(t('responses.error'), {});
    }
  };

  return (
    <>
      <aside className="sidebar">
        <Sidebar />
      </aside>
      <main className="main-content">
        <div className="main-header">
          <button className="button is-primary" onClick={addNewCategoryElement}>
            + {t('actions.add_category')}
          </button>
        </div>
        <div className="main-row">
          <div className="main-left">
            <div className="main-left-items">
              <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={Misc.sortItems(categories).map((category) => category.id)} strategy={verticalListSortingStrategy}>
                  <CategoriesList setActiveItem={setActiveItem} items={Misc.sortItems(categories)} category={props.category} activeItem={activeItem} />
                </SortableContext>
              </DndContext>
            </div>
          </div>
          <div className="main-right">
            <div>
              <div className="locale-container">
                <LocaleList setActiveLocale={setActiveLocale} activeLocale={activeLocale} display={activeItem ? true : false} />
              </div>
              <br />
              {activeItem !== null ? (
                <>
                  <ActiveCategory
                    item={activeItem}
                    key={activeItem.id}
                    updateItem={updateItem}
                    addItem={addItem}
                    locale={activeLocale}
                  />{' '}
                  <br />
                </>
              ) : (
                ''
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default CategoryIndex
