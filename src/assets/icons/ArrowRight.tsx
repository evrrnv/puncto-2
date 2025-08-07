const ArrowRight = ({
  fillcolor = 'none',
  strokecolor = '#000000',
  className = '',
}) => (
  <svg
    version="1.1"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <g fill={fillcolor}>
      <path d="M0 0h24v24h-24Z"></path>
      <path
        stroke={strokecolor}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M7.505 3l8.995 9.027 -9 8.973"
      ></path>
    </g>
  </svg>
);

export default ArrowRight;
