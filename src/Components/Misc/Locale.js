import React from 'react';

function Locale(props) {
  return (
    <div 
      className={props.active === props.locale ? 'button is-link is-small' : 'button is-light is-small'}
      onClick={(e) => props.setActiveLocale(props.locale)}
    >
      {props.locale}
    </div>
  );
}

export default Locale;
