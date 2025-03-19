import cn from 'classnames';

export const getContainerClasses = () => {
  return 'font-sans text-sm border rounded shadow bg-white overflow-auto max-h-[500px] p-2';
};

export const getItemClasses = (
  isExpanded: boolean, 
  isSelected: boolean, 
  level: number
) => {
  return cn(
    'flex items-center py-1 px-2 rounded cursor-pointer transition-all duration-200',
    { 'bg-blue-100': isSelected },
    { 'font-semibold': isExpanded },
    { 'hover:bg-gray-100': !isSelected }
  );
};

export const getExpandIconClasses = (isExpanded: boolean) => {
  return cn(
    'w-4 h-4 inline-flex items-center justify-center mr-1 transition-transform duration-200',
    { 'transform rotate-90': isExpanded }
  );
};

export const getIndentationStyles = (level: number) => {
  return {
    paddingLeft: `${level * 16}px`,
  };
};

export const getFileIconClasses = () => {
  return 'mr-2';
};

export const getChildrenClasses = (isExpanded: boolean) => {
  return cn(
    'overflow-hidden transition-all duration-200',
    { 'max-h-0': !isExpanded },
    { 'max-h-[1000px]': isExpanded }
  );
}; 