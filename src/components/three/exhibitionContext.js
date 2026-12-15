import { createContext, useContext } from 'react';

export const ExhibitionContext = createContext(null);

export function useExhibitionInput() {
  return useContext(ExhibitionContext);
}
