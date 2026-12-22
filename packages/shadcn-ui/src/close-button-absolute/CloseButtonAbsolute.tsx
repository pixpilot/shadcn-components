import type React from 'react';
import { cn } from '@pixpilot/shadcn';
import { CloseButtonRounded } from '../close-button-rounded';

export interface PopoverCloseButtonProps extends React.ComponentProps<
  typeof CloseButtonRounded
> {}

const CloseButtonAbsolute: React.FC<PopoverCloseButtonProps> = (props) => {
  return (
    <CloseButtonRounded
      {...props}
      className={cn('absolute top-1 right-1', props.className)}
    />
  );
};

CloseButtonAbsolute.displayName = 'CloseButtonAbsolute';

export { CloseButtonAbsolute };
