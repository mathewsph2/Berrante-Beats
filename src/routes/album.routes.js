import { Router } from "express";
import { findAll, findOne, create, update, remove } from "../controllers/album.controller.js";
import { validateId } from "../middlewares/validateId.middleware.js";

const router = Router();

router.get("/", findAll);
router.get("/:id", validateId, findOne);
router.post("/", create);
router.put("/:id", validateId, update);
router.delete("/:id", validateId, remove);

export default router;