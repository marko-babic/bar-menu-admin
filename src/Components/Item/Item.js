import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const Item = (props) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: props.item.id });

  const getClassName = () => {
    if (!props.item.show) {
      return 'button is-danger is-fullwidth';
    }

    return props.item.id === props.active ? 'button is-link is-fullwidth' : 'button is-light is-fullwidth';
  }

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1,
    cursor: isDragging ? 'grabbing' : 'grab',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={getClassName()}
      onClick={() => props.setActiveItem(props.item)}
      {...attributes}
      {...listeners}
    >
      <span>{props.item.translations.sl.name}</span>
    </div>
  );
}

export default Item;
