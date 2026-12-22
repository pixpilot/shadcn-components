import type React from 'react';
import { ColorPickerTrigger as OrgColorPickerTrigger } from '@pixpilot/shadcn';

export type ColorPickerTriggerProps = React.ComponentPropsWithoutRef<
  typeof OrgColorPickerTrigger
>;
const ColorPickerTrigger: React.FC<ColorPickerTriggerProps> = (props) => {
  return <OrgColorPickerTrigger asChild className="w-full " {...props} />;
};

ColorPickerTrigger.displayName = 'ColorPickerTrigger';

export { ColorPickerTrigger };
