import { FC } from 'react';

type EraseProps = {
  fillcolor?: string;
  strokecolor?: string;
  className?: string;
  onClick?: (event: React.MouseEvent<SVGSVGElement, MouseEvent>) => void;
};

const Erase: FC<EraseProps> = ({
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
    <g
      strokeLinecap="round"
      strokeWidth="1.5"
      stroke={strokecolor}
      fill={fillcolor}
      strokeLinejoin="round"
    >
      <path d="M7.527,19.977h1.407c0.53,0 1.039,-0.211 1.414,-0.586l8.724,-8.724c0.781,-0.781 0.781,-2.047 0,-2.828l-3.299,-3.299c-0.781,-0.781 -2.047,-0.781 -2.828,0l-9.427,9.427c-0.781,0.781 -0.781,2.047 0,2.828l2.596,2.596c0.374,0.375 0.882,0.586 1.413,0.586Z"></path>
      <path d="M8.09,9.39l6.13,6.13"></path>
      <path d="M21,19.98h-12.07"></path>
    </g>
    <path fill="none" d="M0,0h24v24h-24Z"></path>

    <rect width="24" height="24" fill="none" />
  </svg>
);

export default Erase;
