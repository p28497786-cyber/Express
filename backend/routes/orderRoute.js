  import express from "express"
  import authMiddle from"../middleware/auth.js"
  import { placeOrder, userOrders, verifyOrder, listOrders, updateStatus } from "../controllers/orderController.js"
import authMiddleware from "../middleware/auth.js";

  const orderRouter=express.Router();

  orderRouter.post("/place",authMiddleware,placeOrder);
  orderRouter.post("/",verifyOrder)
  orderRouter.post("/userorders",authMiddleware,userOrders)
  orderRouter.get('/list',listOrders)
  orderRouter.post("/status",updateStatus)

  export default orderRouter;