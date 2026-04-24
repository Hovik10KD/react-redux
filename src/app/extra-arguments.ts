import { router } from "../routes";
import { api } from "../shared/api";

export const extraArgument = { api, router };

export type ExtraArgument = typeof extraArgument;
