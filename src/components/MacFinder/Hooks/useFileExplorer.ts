import { useState, useEffect, useCallback } from 'react';
import { FileNode, ExpandedItems } from '../Types/FileExplorerTypes';
import { flattenTree, findNextNode } from '../Utils/FileExplorerUtils';

export const useFileExplorer = (
  data: FileNode[],
  initialSelectedId?: string
) => {
  const [expandedItems, setExpandedItems] = useState<ExpandedItems>({});
  const [selectedId, setSelectedId] = useState<string | null>(initialSelectedId || null);
  const [flatNodes, setFlatNodes] = useState<FileNode[]>([]);

  // Initialize flat list of nodes for keyboard navigation
  useEffect(() => {
    setFlatNodes(flattenTree(data));
  }, [data]);

  // Toggle expansion state of a folder
  const toggleExpand = useCallback((node: FileNode) => {
    if (node.type !== 'folder') return;
    
    setExpandedItems(prev => ({
      ...prev,
      [node.id]: !prev[node.id]
    }));
  }, []);

  // Handle item selection
  const selectItem = useCallback((node: FileNode) => {
    setSelectedId(node.id);
  }, []);

  // Keyboard navigation handler
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!['ArrowUp', 'ArrowDown', 'ArrowRight', 'ArrowLeft', 'Enter'].includes(e.key)) return;
    
    e.preventDefault();
    
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      const nextNode = findNextNode(
        flatNodes, 
        selectedId, 
        e.key === 'ArrowDown' ? 'down' : 'up'
      );
      if (nextNode) {
        setSelectedId(nextNode.id);
      }
    } 
    
    else if (e.key === 'ArrowRight' && selectedId) {
      // Expand folder
      const node = flatNodes.find(n => n.id === selectedId);
      if (node && node.type === 'folder') {
        setExpandedItems(prev => ({
          ...prev,
          [node.id]: true
        }));
      }
    } 
    
    else if (e.key === 'ArrowLeft' && selectedId) {
      // Collapse folder
      const node = flatNodes.find(n => n.id === selectedId);
      if (node && node.type === 'folder' && expandedItems[node.id]) {
        setExpandedItems(prev => ({
          ...prev,
          [node.id]: false
        }));
      }
    }
    
    else if (e.key === 'Enter' && selectedId) {
      // Toggle folder expansion
      const node = flatNodes.find(n => n.id === selectedId);
      if (node && node.type === 'folder') {
        toggleExpand(node);
      }
    }
  }, [selectedId, flatNodes, expandedItems, toggleExpand]);

  // Set up keyboard event listener
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  return {
    expandedItems,
    selectedId,
    toggleExpand,
    selectItem
  };
}; 