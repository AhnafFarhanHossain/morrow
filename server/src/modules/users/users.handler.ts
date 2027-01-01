import type { RouteHandler } from "@hono/zod-openapi";
// import type { AppEnv } from "../../config/types";
import type { createUsersRoute, deleteUsersRoute } from "./users.route";
import { createUser, deleteUser, DuplicateEmailError } from "./users.service";

export const createUsersHandler: RouteHandler<
  typeof createUsersRoute
  // AppEnv
> = async (c) => {
  const body = c.req.valid("json");

  try {
    const created = await createUser(body);
    return c.json(created, 201);
  } catch (err) {
    if (err instanceof DuplicateEmailError) {
      return c.json(
        { message: "An account with this email already exists" },
        409,
      );
    }
    throw err;
  }
};

export const deleteUsersHandler: RouteHandler<typeof deleteUsersRoute> = async (
  c,
) => {
  try {
    const { user_id } = c.req.valid("json");
    await deleteUser(user_id);
    return c.body(null, 204);
  } catch (err) {
    return c.json({ message: "Failed to delete user" }, 500);
    throw err;
  }
};
