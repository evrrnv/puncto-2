const EyeOpen = ({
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
    <g
      strokeLinecap="round"
      strokeWidth="1.5"
      stroke={strokecolor}
      fill={fillcolor}
      strokeLinejoin="round"
    >
      <path d="M3.135 14.998c-.181-.305-.181-.691 0-.996 1.905-3.223 5.385-6.002 8.865-6.002 3.48 0 6.959 2.779 8.864 6.001 .181.306.181.693 0 .999 -1.905 3.221-5.384 6-8.864 6 -3.48 0-6.96-2.779-8.865-6.002Z"></path>
      <path
        strokeWidth="1.4286"
        d="M14.121 12.379c1.172 1.172 1.172 3.071 0 4.243 -1.172 1.172-3.071 1.172-4.243 0 -1.172-1.172-1.172-3.071 0-4.243 1.172-1.172 3.072-1.172 4.243 0"
      ></path>
      <path d="M12 2.5v2.5"></path>
      <path d="M5 4.5l1.68 2"></path>
      <path d="M19 4.5l-1.68 2"></path>
    </g>
  </svg>
);

export default EyeOpen;
