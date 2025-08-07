import { FC } from 'react';

type CopyPasteProps = {
  fillcolor?: string;
  strokecolor?: string;
  className?: string;
  onClick?: (event: React.MouseEvent<SVGSVGElement, MouseEvent>) => void;
};

const CopyPaste: FC<CopyPasteProps> = ({
  fillcolor = '#ffffff',
  strokecolor = '#000000',
  className = '',
  onClick,
}) => (
  <svg
    id="Layer_3"
    data-name="Layer 3"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    className={className}
    onClick={onClick}
  >
    <g fill="none">
      <path d="M24 24h-24v-24h24v24Z"></path>
      <path
        fill={fillcolor}
        stroke={strokecolor}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M7 15h-2c-1.105 0-2-.895-2-2v-8c0-1.105.895-2 2-2h8c1.105 0 2 .895 2 2v2"
      ></path>
      <path
        fill={fillcolor}
        stroke={strokecolor}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M13 19h-4c-1.105 0-2-.895-2-2v-8c0-1.105.895-2 2-2h8c1.105 0 2 .895 2 2v4"
      ></path>
      <line
        x1="19"
        x2="19"
        y1="17"
        y2="21"
        fill={fillcolor}
        stroke={strokecolor}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      ></line>
      <line
        x1="17"
        x2="21"
        y1="19"
        y2="19"
        fill={fillcolor}
        stroke={strokecolor}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      ></line>
    </g>
  </svg>
);

export default CopyPaste;
