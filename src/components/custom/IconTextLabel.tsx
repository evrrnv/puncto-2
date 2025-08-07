import { twMerge } from 'tailwind-merge';

import { IconTextLabelProps } from '@/modules/timesheet/types';

import SingleDoubleRowText from './SingleDoubleRowText';

const IconTextLabel: React.FC<IconTextLabelProps> = ({
  iconData,
  textData,
  className,
}) => {
  const { icon: IconComponent, iconClasses } = iconData || {};
  const {
    strokeColor = 'hsl(var(--muted-foreground))',
    fillColor = 'transparent',
    size = 24,
    strokeWidth = 1.5,
  } = iconClasses || {};

  const { text = [], textClasses = [] } = textData || {};

  return (
    <div className={twMerge('flex items-center gap-2', className)}>
      {IconComponent && (
        <div
          className="flex items-center justify-center"
          style={{
            width: size,
            height: size,
          }}
        >
          <IconComponent
            fill={fillColor}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            className={twMerge('shrink-0', className)}
          />
        </div>
      )}

      {text.length > 0 && (
        <SingleDoubleRowText text={text} textClasses={textClasses} />
      )}
    </div>
  );
};

export default IconTextLabel;
