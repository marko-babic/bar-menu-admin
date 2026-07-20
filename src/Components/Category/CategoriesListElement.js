import React from 'react';
import Defaults from '../../Helpers/Defaults';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useNavigate } from 'react-router-dom';

const CategoriesListElement = (props) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: props.item.id });
  const navigate = useNavigate();

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1,
    cursor: isDragging ? 'grabbing' : 'grab',
  };

  const getClassName = () => {
    if (!props.item.show) {
      return 'button is-danger is-fullwidth';
    }

    return props.isActive ? 'button is-link is-fullwidth' : 'button is-light is-fullwidth';
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={getClassName()}
      id={'element' + props.item.id}
      onClick={(e) => props.setActiveItem(props.item)}
      onDoubleClick={() => navigate('/categories/' + props.item.id)}
      {...attributes}
      {...listeners}
    >
        <span className="name">{props.item.translations[Defaults().locale()].name}</span>
    </div>
  );
}

export default CategoriesListElement;
