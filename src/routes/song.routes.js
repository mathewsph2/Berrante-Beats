import { Router } from "express";
import { findAll, findOne, create, remove, update, findAllFavorites, removeAll } from "../controllers/song.controller.js";
import { validateId } from "../middlewares/validateId.middleware.js";

const router = Router();

router.get("/", findAll);
router.get("/favorites", findAllFavorites); 

router.get("/:id", validateId, findOne);

router.post("/", create);

router.delete("/:id", validateId, remove);

router.delete("/", removeAll);

router.put("/:id", validateId, update);

export default router;