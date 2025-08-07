const EyeClosed = ({
  fillcolor = 'none',
  strokecolor = '#323232',
  className = '',
}: {
  fillcolor?: string;
  strokecolor?: string;
  className?: string;
}) => (
  <svg
    version="1.1"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    className={className}
  >
    <g fill="none">
      <path d="M0 0h24v24h-24Z"></path>
      <path
        fill={fillcolor}
        stroke={strokecolor}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M3.118 12.467c-.157-.291-.157-.644 0-.935 1.892-3.499 5.387-6.532 8.882-6.532 3.495 0 6.99 3.033 8.882 6.533 .157.291.157.644 0 .935 -1.892 3.499-5.387 6.532-8.882 6.532 -3.495 0-6.99-3.033-8.882-6.533Z"
      ></path>
      <path
        fill={fillcolor}
        stroke={strokecolor}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4286"
        d="M14.1213 9.87868c1.17157 1.17157 1.17157 3.07107 0 4.24264 -1.17157 1.17157-3.07107 1.17157-4.24264 0 -1.17157-1.17157-1.17157-3.07107 0-4.24264 1.17157-1.17157 3.07107-1.17157 4.24264 0"
      ></path>
    </g>
  </svg>
);

export default EyeClosed;
