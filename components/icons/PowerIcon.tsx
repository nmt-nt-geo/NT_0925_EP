
import React, { type SVGProps } from 'react';

const PowerIcon: React.FC<SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 4.5 5.25 6-5.25 6m-1.5-12 5.25 6-5.25 6" />
    </svg>
);

export default PowerIcon;
