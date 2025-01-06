import { Fragment } from 'react';

const Grid = (props:any) => {
    const {className, gap = '5', lgGap = '7.5', col = '1', smCol= '1', mdCol = '2', lgCol = '3', xlCol = '4'} = props;
    
  return (
    <Fragment>
      <div className={`${className} grid grid-cols-${col} sm:grid-cols-${smCol} md:grid-cols-${mdCol} lg:grid-cols-${lgCol} xl:grid-cols-${xlCol} gap-${gap} lg:gap-${lgGap}`}>
        {props.children}
      </div>
    </Fragment>
  );
};

export { Grid };
