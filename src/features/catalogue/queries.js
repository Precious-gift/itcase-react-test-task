import { useQuery } from "@tanstack/react-query";
import { getProducts, getSizes } from "../../services/api.js";

export function useProducts(enabled = true) {
  return useQuery({ queryKey: ["products"], queryFn: getProducts, enabled });
}

export function useSizes(enabled = true) {
  return useQuery({ queryKey: ["sizes"], queryFn: getSizes, enabled });
}
