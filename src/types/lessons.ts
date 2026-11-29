import type { Dispatch, SetStateAction } from "react";

export interface AreaInterface {
  id: number;
  nome: string;
  friendly_name: string;
}

export interface TrilhaContextType {
  selectedTrilha: AreaInterface;
  setSelectedTrilha: Dispatch<SetStateAction<AreaInterface>>;
  selectedMacro: AreaInterface;
  setSelectedMacro: Dispatch<SetStateAction<AreaInterface>>;
}

// This legacy endpoint is not consumed by the Cognos screens. Its response
// requires validation before use; the private service contract is not included.
export type LessonInterfaceApiData = unknown;
