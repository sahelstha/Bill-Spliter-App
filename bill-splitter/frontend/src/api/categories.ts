import type { Category } from "@/types/category";
import api from "./api";

export const fetchCategories = async (): Promise<Category[]> => {
  const { data } = await api.get("api/categories");
  return data;
};
