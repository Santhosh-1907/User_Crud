import * as jsonApi from "./providers/jsonserverUsersApi";
import * as originalApi from "./providers/originalUsersApi";

const provider = (import.meta.env.VITE_API_PROVIDER || "jsonserver").toLowerCase();
const impl = provider === "original" ? originalApi : jsonApi;

export const listUsers = (...args) => impl.listUsers(...args);
export const createUser = (...args) => impl.createUser(...args);
export const updateUser = (...args) => impl.updateUser(...args);
export const deleteUser = (...args) => impl.deleteUser(...args);
