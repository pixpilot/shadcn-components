'use client';

import { cn, Switch } from '@pixpilot/shadcn';
import { MoonIcon, SunIcon } from 'lucide-react';

const DEFAULT_ICON_SIZE = 16;

export interface ThemeModeSwitchOutsideProps {
  id?: string;
  /** Whether to render the sun/moon icons at all. */
  showIcons?: boolean;
  /** Icon size in pixels. */
  iconSize?: number;
  /** Wrapper class name. */
  className?: string;
  /** Class name applied to the underlying Switch. */
  switchClassName?: string;
  disabled?: boolean;
  ariaLabel?: string;
  /** The resolved theme value ("light" | "dark") */
  value?: string;
  /** Function to change the theme */
  onChange?: (theme: string) => void;
}

/**
 * Light/Dark theme switch with icons outside the switch.
 * Icons flank the switch control on either side.
 * Pure component - requires value and onChange props.
 */
export function ThemeModeSwitchOutside(props: ThemeModeSwitchOutsideProps) {
  const {
    showIcons = true,
    id,
    iconSize = DEFAULT_ICON_SIZE,
    className,
    switchClassName,
    disabled,
    ariaLabel = 'Toggle theme',
    value,
    onChange,
  } = props;

  const isDark = value === 'dark';

  const onCheckedChange = (checked: boolean) => {
    onChange?.(checked ? 'dark' : 'light');
  };

  if (!showIcons) {
    return (
      <Switch
        id={id}
        checked={isDark}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        className={cn(switchClassName)}
        aria-label={ariaLabel}
      />
    );
  }

  return (
    <div className={cn('inline-flex items-center gap-2 px-2', className)}>
      <SunIcon
        className={cn('transition-opacity ', isDark ? 'opacity-50  ' : 'opacity-100')}
        style={{ width: iconSize, height: iconSize }}
      />
      <Switch
        id={id}
        checked={isDark}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        className={cn(switchClassName)}
        aria-label={ariaLabel}
      />
      <MoonIcon
        className={cn('transition-opacity', isDark ? 'opacity-100' : 'opacity-50')}
        style={{ width: iconSize, height: iconSize }}
      />
      <span className="sr-only">{ariaLabel}</span>
    </div>
  );
}

ThemeModeSwitchOutside.displayName = 'ThemeModeSwitchOutside';
