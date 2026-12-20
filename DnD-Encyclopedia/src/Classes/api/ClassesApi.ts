import { externalAxios } from "../../Shared/api/baseApi";
import type { ApiRef } from "../../Shared/interfaces/ApiRef";

export interface Class {
  index: string;
  name: string;
  url: string;
}
export interface ClassList {
  count: number;
  results: Class[];
}

export interface ClassDetail extends Class {
  hit_die: number;
  class_levels: string;
  spells?: string;
  proficiencies: ApiRef[];
  saving_throws: ApiRef[];
  subclasses: ApiRef[];
  starting_equipment: Array<{
    quantity: number;
    equipment: ApiRef;
  }>;
  spellcasting?: {
    level: number;
    spellcasting_ability: ApiRef;
    info: Array<{
      name: string;
      desc: string[];
    }>;
  };
  proficiency_choices?: Array<Record<string, unknown>>;
  starting_equipment_options?: Array<Record<string, unknown>>;
  multi_classing?: {
    prerequisites?: Array<{
      ability_score: ApiRef;
      minimum_score: number;
    }>;
    proficiencies?: ApiRef[];
  };
  updated_at: string;
}

export const getClass = async (signal?: AbortSignal) => {
  const { data } = await externalAxios.get<ClassList>("/api/2014/classes", {
    signal,
  });
  return data.results;
};
export const getClassDetail = async (index: string, signal?: AbortSignal) => {
  const { data } = await externalAxios.get<ClassDetail>(
    `/api/2014/classes/${index}`,
    { signal },
  );
  return data;
};
