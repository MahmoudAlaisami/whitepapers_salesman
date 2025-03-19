export interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'folder';
  children?: FileNode[];
}

export interface FileExplorerProps {
  data: FileNode[];
  onSelect?: (node: FileNode) => void;
  initialSelectedId?: string;
}

export interface FileItemProps {
  node: FileNode;
  level: number;
  isExpanded: boolean;
  isSelected: boolean;
  onToggle: (node: FileNode) => void;
  onSelect: (node: FileNode) => void;
}

export type ExpandedItems = Record<string, boolean>; 