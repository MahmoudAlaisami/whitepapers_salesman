import React, { useEffect, useRef } from 'react';
import { FileExplorerProps, FileItemProps, FileNode } from '../Types/FileExplorerTypes';
import { useFileExplorer } from '../Hooks/useFileExplorer';
import { getFileIcon } from '../Helpers/FileExplorerHelper';
import { 
  getContainerClasses, 
  getItemClasses, 
  getExpandIconClasses,
  getIndentationStyles,
  getFileIconClasses,
  getChildrenClasses
} from '../Styles/FileExplorer.styles';

/**
 * Individual file item component
 */
const FileItem: React.FC<FileItemProps> = ({ 
  node, 
  level, 
  isExpanded, 
  isSelected,
  onToggle, 
  onSelect 
}) => {
  const itemRef = useRef<HTMLDivElement>(null);
  
  // Scroll selected item into view
  useEffect(() => {
    if (isSelected && itemRef.current) {
      itemRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [isSelected]);

  return (
    <div>
      <div 
        ref={itemRef}
        className={getItemClasses(isExpanded, isSelected, level)}
        style={getIndentationStyles(level)}
        onClick={() => {
          onSelect(node);
          if (node.type === 'folder') {
            onToggle(node);
          }
        }}
        data-testid={`file-item-${node.id}`}
      >
        {node.type === 'folder' && (
          <span className={getExpandIconClasses(isExpanded)}>▶</span>
        )}
        <span className={getFileIconClasses()}>{getFileIcon(node)}</span>
        <span>{node.name}</span>
      </div>
      
      {node.type === 'folder' && node.children && (
        <div className={getChildrenClasses(isExpanded)}>
          {node.children.map(child => (
            <FileItem
              key={child.id}
              node={child}
              level={level + 1}
              isExpanded={isExpanded && !!child.type === 'folder' && isExpanded}
              isSelected={isSelected}
              onToggle={onToggle}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
};

/**
 * Main FileExplorer component
 */
const FileExplorer: React.FC<FileExplorerProps> = ({ 
  data,
  onSelect,
  initialSelectedId
}) => {
  const { 
    expandedItems, 
    selectedId, 
    toggleExpand, 
    selectItem 
  } = useFileExplorer(data, initialSelectedId);

  const handleSelect = (node: FileNode) => {
    selectItem(node);
    if (onSelect) {
      onSelect(node);
    }
  };

  return (
    <div 
      className={getContainerClasses()}
      tabIndex={0}
      data-testid="file-explorer"
    >
      {data.map(node => (
        <FileItem
          key={node.id}
          node={node}
          level={0}
          isExpanded={!!expandedItems[node.id]}
          isSelected={selectedId === node.id}
          onToggle={toggleExpand}
          onSelect={handleSelect}
        />
      ))}
    </div>
  );
};

export default FileExplorer; 