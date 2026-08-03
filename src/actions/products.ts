"use client";

import siblaReq from "./config/sibilaReq";
import { filterFalslyValues } from "../utils/common";
import { APIResponse } from "@/types";

export const getProducts = async (filter = {}): Promise<APIResponse<Product>> => {
  const res = await siblaReq.get("/api/v1/merchant/products", {
    params: {...filterFalslyValues(filter), status: "Published"},
  });

  return res.data;
};
