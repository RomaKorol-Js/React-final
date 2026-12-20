import { externalAxios } from "../../Shared/api/baseApi";
import type { ApiRef } from "../../Shared/interfaces/ApiRef";

export interface Monster {
  index: string;
  name: string;
  url: string;
}
export interface MonsterAction {
  name?: string;
  desc?: string | string[];
}
export interface MonsterList {
  count: number;
  results: Monster[];
}

export interface MonsterDetail extends Monster {
  name: string;
  desc: string;
  size: string;
  type: string;
  alignment: string;
  armor_class: Array<Record<string, unknown>>;
  hit_points: number;
  hit_dice: string;
  hit_points_roll: string;
  speed: Record<string, string>;
  strength: number;
  dexterity: number;
  constitution: number;
  intelligence: number;
  wisdom: number;
  charisma: number;
  proficiency_bonus: number;
  challenge_rating: number;
  xp: number;
  languages: string;
  senses: Record<string, string | number>;
  proficiencies: Array<{
    value: number;
    proficiency: ApiRef;
  }>;
  damage_vulnerabilities: string[];
  damage_resistances: string[];
  damage_immunities: string[];
  condition_immunities: ApiRef[];
  special_abilities: MonsterAction[];
  actions: MonsterAction[];
  reactions: MonsterAction[];
  legendary_actions: MonsterAction[];
  forms: ApiRef[];
  image?: string;
  updated_at: string;
}

export const getMonster = async (signal?: AbortSignal) => {
  const { data } = await externalAxios.get<MonsterList>("/api/2014/monsters", {
    signal,
  });
  return data.results;
};
export const getMonsterDetail = async (index: string, signal?: AbortSignal) => {
  const { data } = await externalAxios.get<MonsterDetail>(
    `/api/2014/monsters/${index}`,
    { signal },
  );
  return data;
};
