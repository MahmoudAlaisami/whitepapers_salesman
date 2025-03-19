import { FileNode } from '../Types/FileExplorerTypes';

/**
 * Flattens the file tree into a single array for easier traversal
 */
export const flattenTree = (nodes: FileNode[]): FileNode[] => {
  return nodes.reduce<FileNode[]>((acc, node) => {
    acc.push(node);
    if (node.children && node.children.length > 0) {
      acc.push(...flattenTree(node.children));
    }
    return acc;
  }, []);
};

/**
 * Finds the next selectable node based on current selection and navigation direction
 */
export const findNextNode = (
  flatNodes: FileNode[],
  currentId: string | null,
  direction: 'up' | 'down'
): FileNode | null => {
  if (!currentId || flatNodes.length === 0) {
    return flatNodes[0] || null;
  }

  const currentIndex = flatNodes.findIndex((node) => node.id === currentId);
  if (currentIndex === -1) return null;

  const nextIndex = direction === 'down' 
    ? Math.min(currentIndex + 1, flatNodes.length - 1) 
    : Math.max(currentIndex - 1, 0);

  return flatNodes[nextIndex];
};

/**
 * Gets file extension from filename
 */
export const getFileExtension = (filename: string): string => {
  const parts = filename.split('.');
  return parts.length > 1 ? parts[parts.length - 1].toLowerCase() : '';
}; 