import { hc } from "hono/client";
import type { ApiType } from "../../../src/api";

export const client = hc<ApiType>("/api");
