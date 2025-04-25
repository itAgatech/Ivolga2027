import React, {forwardRef} from 'react';

export const Item = forwardRef(({children, id, ...props}, ref) => {
  return (
    <div {...props} ref={ref}>{id}</div>

    
  )
});