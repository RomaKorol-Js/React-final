import { externalAxios } from "../../Shared/api/baseApi";
import type { ApiRef } from "../../Shared/interfaces/ApiRef";

export interface Spell {
  index: string;
  name: string;
  url: string;
}
export interface SpellList {
  count: number;
  results: Spell[];
}
export interface SpellDamage {
  damage_type?: ApiRef;
  damage_at_slot_level?: Record<string, string>;
  damage_at_character_level?: Record<string, string>;
}

export interface SpellDetail extends Spell {
  level: number;
  range: string;
  damage?: SpellDamage[];
  casting_time: string;
  attack_type?: string;
  duration: string;
  components: string[];
  material?: string;
  ritual: boolean;
  concentration: boolean;
  desc: string[];
  higher_level?: string[];
  area_of_effect?: {
    type: string;
    size: number;
  };
  dc?: {
    dc_type: ApiRef;
    dc_success: string;
  };
  school: ApiRef;
  classes: ApiRef[];
  subclasses: ApiRef[];
  updated_at: string;
}
export const getSpell = async (signal?: AbortSignal) => {
  const { data } = await externalAxios.get<SpellList>("/api/2014/spells", { signal });
  return data.results;
};
export const getSpellDetail = async (index: string, signal?: AbortSignal) => {
  const { data } = await externalAxios.get<SpellDetail>(
    `/api/2014/spells/${index}`,
    { signal }
  );
  return data;
};
