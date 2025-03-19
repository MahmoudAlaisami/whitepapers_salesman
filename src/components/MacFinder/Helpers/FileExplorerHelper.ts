import { FileNode } from '../Types/FileExplorerTypes';

/**
 * Determines appropriate icon based on file type and extension
 */
export const getFileIcon = (node: FileNode): string => {
  if (node.type === 'folder') {
    return '📁';
  }
  
  // Get file extension
  const extension = node.name.split('.').pop()?.toLowerCase() || '';
  
  // Return icon based on file type
  switch (extension) {
    case 'pdf':
      return '📄';
    case 'jpg':
    case 'jpeg':
    case 'png':
    case 'gif':
      return '🖼️';
    case 'doc':
    case 'docx':
      return '📝';
    case 'xls':
    case 'xlsx':
      return '📊';
    case 'ppt':
    case 'pptx':
      return '📺';
    case 'mp3':
    case 'wav':
      return '🎵';
    case 'mp4':
    case 'mov':
      return '🎬';
    case 'zip':
    case 'rar':
      return '🗜️';
    default:
      return '📄';
  }
};

/**
 * Determines if a node is visible based on parent expansion state
 */
export const isNodeVisible = (
  node: FileNode, 
  parentPath: string[], 
  expandedItems: Record<string, boolean>
): boolean => {
  // Root level items are always visible
  if (parentPath.length === 0) return true;
  
  // Check if all parent folders are expanded
  return parentPath.every(id => expandedItems[id]);
}; 