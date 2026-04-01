import {Router } from "express";
import * as controller from "../controllers/todo.controller";
import { allowRoles } from '../middlewares/role.middleware';
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.post("/", controller.create);
router.get("/", controller.getAll);
router.put("/:id", controller.update);
router.delete("/:id", controller.remove);
router.get('/search', controller.search);

router.get('/all-users',
  authMiddleware,
  allowRoles('ADMIN'),
  controller.getAll
);

router.post('/refresh', controller.refresh);
export default router 