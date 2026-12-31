import { createOpenApiApp } from "../../config/openapi";
import { getUsersHandler } from "./users.handler";
import { getUsersRoute } from "./users.route";

const users = createOpenApiApp().openapi(getUsersRoute, getUsersHandler);

export default users;