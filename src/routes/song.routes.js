import { Router } from "express";
import { findAll, findOne, create } from "../controllers/song.controller.js";
import { validateId } from "../middlewares/validateId.middleware.js";

const router = Router();

router.get("/", findAll);

router.get("/:id", validateId, findOne);

router.post("/", create);

export default router;