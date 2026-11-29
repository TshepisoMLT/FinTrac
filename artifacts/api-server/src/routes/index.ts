import { Router, type IRouter } from "express";
import categoriesRouter from "./categories";
import dashboardRouter from "./dashboard";
import healthRouter from "./health";
import transactionsRouter from "./transactions";

const router: IRouter = Router();

router.use(healthRouter);
router.use(categoriesRouter);
router.use(dashboardRouter);
router.use(transactionsRouter);

export default router;
