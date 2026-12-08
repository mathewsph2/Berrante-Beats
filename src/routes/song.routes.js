import { Router } from "express";
import { findAll, findOne } from "../controllers/song.controller.js";
import { validateId } from "../middlewares/validateId.middleware.js";

const router = Router();

router.get("/", findAll);

router.get("/:id", validateId, findOne);

export default router;