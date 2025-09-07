
import React, { type SVGProps } from 'react';

const WorkIcon: React.FC<SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672ZM12 2.25V4.5m5.834.166-1.591 1.591M20.25 10.5H18M15.834 15.834 14.242 14.242M8.166 15.834 9.758 14.242m-3.416-3.416H4.5M6.166 8.166 7.758 9.758m5.834-5.584A3.752 3.752 0 0 0 12 2.25a3.752 3.752 0 0 0-1.666.416M12 12a3.75 3.75 0 1 1 0-7.5 3.75 3.75 0 0 1 0 7.5Z" />
  </svg>
);

export default WorkIcon;
