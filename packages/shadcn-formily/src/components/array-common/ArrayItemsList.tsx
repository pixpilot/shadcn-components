import type { ArrayField as FormilyArrayField } from '@formily/core';
import type React from 'react';
import { observer, useField, useFieldSchema } from '@formily/react';
import { cn } from '@pixpilot/shadcn';
import { getArrayItemInfo } from '../../utils';
import { useArrayComponents } from '../array-base';
import { SortableContainer } from '../array-sortable';
import { ListItem } from './ListItem';
import { useArrayDataSource } from './use-array-data-source';

export interface ArrayItemsListProps {
  /**
   * Additional CSS classes
   */
  className?: string;

  isNewItem?: (index: number) => boolean;
  activeIndex?: number;
  /**
   * Additional props to pass to the container
   */
  containerProps?: React.HTMLAttributes<HTMLDivElement>;

  children?: React.ReactNode;
}

/**
 * Shared component for rendering array items list
 * Displays items with move up/down, edit, and remove controls
 */
export const ArrayItemsList: React.FC<ArrayItemsListProps> = observer(
  ({ isNewItem, activeIndex, children, className, containerProps }) => {
    const field = useField<FormilyArrayField>();
    const schema = useFieldSchema();

    const dataSource = useArrayDataSource();
    const { ArrayItemsContainer } = useArrayComponents();

    return (
      <ArrayItemsContainer
        {...containerProps}
        className={cn(containerProps?.className, className)}
        schema={schema}
        basePath={field.address.toString()}
        hasItems={dataSource.length > 0}
      >
        <SortableContainer>
          {dataSource.map((_item, index) => {
            const { itemKey, record } = getArrayItemInfo(field, index);
            const isNew = isNewItem?.(index);
            return (
              <ListItem
                key={itemKey}
                itemKey={itemKey}
                index={index}
                record={record}
                isNew={isNew}
                isAnchor={activeIndex === index && !isNew}
              />
            );
          })}
        </SortableContainer>
        {children}
      </ArrayItemsContainer>
    );
  },
);

ArrayItemsList.displayName = 'ArrayItemsList';
