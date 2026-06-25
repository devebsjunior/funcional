import express from "express";
import { registerController } from "./decorators/controller.decorators";
import { OrderController } from "./controller/order.controller";

const app = express();

app.use(express.json());

// registra controllers
registerController(app, OrderController);

export default app;
