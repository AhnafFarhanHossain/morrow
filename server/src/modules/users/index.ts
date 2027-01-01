import { createOpenApiApp } from "../../config/openapi";
import { createUsersHandler, deleteUsersHandler } from "./users.handler";
import { createUsersRoute, deleteUsersRoute } from "./users.route";

const users = createOpenApiApp()
  .openapi(createUsersRoute, createUsersHandler)
  .openapi(deleteUsersRoute, deleteUsersHandler);

export default users;
