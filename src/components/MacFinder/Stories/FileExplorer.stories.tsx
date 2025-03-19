import React from 'react';
import { Story, Meta } from '@storybook/react';
import FileExplorer from '../Components/FileExplorer';
import { FileExplorerProps, FileNode } from '../Types/FileExplorerTypes';

export default {
  title: 'Components/FileExplorer',
  component: FileExplorer,
  argTypes: {
    onSelect: { action: 'selected' }
  },
} as Meta;

const Template: Story<FileExplorerProps> = (args) => <FileExplorer {...args} />;

// Sample file structure
const sampleData: FileNode[] = [
  {
    id: '1',
    name: 'Documents',
    type: 'folder',
    children: [
      {
        id: '2',
        name: 'Work',
        type: 'folder',
        children: [
          { id: '3', name: 'report.pdf', type: 'file' },
          { id: '4', name: 'presentation.pptx', type: 'file' },
        ],
      },
      {
        id: '5',
        name: 'Personal',
        type: 'folder',
        children: [
          { id: '6', name: 'budget.xlsx', type: 'file' },
          { id: '7', name: 'vacation.jpg', type: 'file' },
        ],
      },
      { id: '8', name: 'notes.txt', type: 'file' },
    ],
  },
  {
    id: '9',
    name: 'Pictures',
    type: 'folder',
    children: [
      { id: '10', name: 'family.jpg', type: 'file' },
      { id: '11', name: 'beach.png', type: 'file' },
    ],
  },
  {
    id: '12',
    name: 'Music',
    type: 'folder',
    children: [
      { id: '13', name: 'song.mp3', type: 'file' },
      { id: '14', name: 'album.zip', type: 'file' },
    ],
  },
  { id: '15', name: 'todo.md', type: 'file' },
];

export const Default = Template.bind({});
Default.args = {
  data: sampleData,
};

export const WithInitialSelection = Template.bind({});
WithInitialSelection.args = {
  data: sampleData,
  initialSelectedId: '3',
}; 