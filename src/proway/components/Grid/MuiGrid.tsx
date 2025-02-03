import * as React from 'react';
import Grid from '@mui/material/Grid2';

export const GridCol = (props: any) => {
    const {className = "", xs = 12, sm = 12, md = 4, lg= 6, xl = 6, } = props;

    const colSize = {xs:xs, sm:sm, md:md, lg:lg, xl:xl}
    return (
        <Grid size={colSize} className={className}>{props.children}</Grid>
    )
}

export default function GridRow(props:any) {
    const {className = "", spacing = 2 } = props;
  return (
    <Grid container spacing={spacing} className={className}>
        {props.children}
    </Grid>
  );
}
