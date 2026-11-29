import { Router, type IRouter } from "express";
import { ListCategoriesResponse } from "@workspace/api-zod";
import { DEFAULT_CATEGORIES } from "../lib/fintrak";
import requireAuth from "../middlewares/requireAuth";

const router: IRouter = Router();

router.get("/categories", requireAuth, (_req, res): void => {
  res.json(ListCategoriesResponse.parse(DEFAULT_CATEGORIES));
});

export default router;
