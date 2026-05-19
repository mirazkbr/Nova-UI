import { ReactNode } from 'react';

export interface DocComponent {
  id: string;
  name: string;
  description: string;
  usage: string;
  example: ReactNode;
  props: {
    name: string;
    type: string;
    description: string;
    default?: string;
  }[];
}
