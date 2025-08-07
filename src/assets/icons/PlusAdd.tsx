const PlusAdd = ({
  fillcolor = '#ffffff',
  strokecolor = '#000000',
  className = '',
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    className={className}
  >
    <line
      x1="5"
      y1="12"
      x2="19"
      y2="12"
      fill={fillcolor}
      stroke={strokecolor}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="3.5"
    />
    <line
      x1="12"
      y1="19"
      x2="12"
      y2="5"
      fill={fillcolor}
      stroke={strokecolor}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="3.5"
    />
  </svg>
);

export default PlusAdd;
