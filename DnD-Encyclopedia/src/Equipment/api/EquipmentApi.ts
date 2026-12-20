import { externalAxios } from "../../Shared/api/baseApi";
import type { ApiRef } from "../../Shared/interfaces/ApiRef";

export interface Equipment {
  index: string;
  name: string;
  url: string;
}

export interface EquipmentList {
  count: number;
  results: Equipment[];
}

export interface EquipmentDetail extends Equipment {
  equipment_category: ApiRef;
  equipment_categories?: ApiRef[];
  gear_category?: ApiRef;
  category_range?: string;
  weapon_category?: string;
  weapon_range?: string;
  armor_class?: {
    base: number;
    dex_bonus?: boolean;
    max_bonus?: number;
  };
  cost: {
    quantity: number;
    unit: string;
  };
  damage?: {
    damage_dice: string;
    damage_type: ApiRef;
  };
  two_handed_damage?: {
    damage_dice: string;
    damage_type: ApiRef;
  };
  range?: {
    normal?: number;
    long?: number;
  };
  weight?: number;
  properties?: ApiRef[];
  desc?: string[];
  special?: string[];
  contents?: Array<{
    item: ApiRef;
    quantity: number;
  }>;
  updated_at: string;
}

export const getEquipment = async (signal?: AbortSignal) => {
  const { data } = await externalAxios.get<EquipmentList>(
    "/api/2014/equipment",
    { signal },
  );
  return data.results;
};

export const getEquipmentDetail = async (
  index: string,
  signal?: AbortSignal,
) => {
  const { data } = await externalAxios.get<EquipmentDetail>(
    `/api/2014/equipment/${index}`,
    { signal },
  );
  return data;
};
