import { Router } from "express";
import authRoute from "./modules/user/route";
import quizRoutes from "./modules/quiz/route";
export default function (router: Router) {
  router.get("/", (req, res) => {
    res.json({ status: "success", message: "Health Check" });
  });

  authRoute(router);
  quizRoutes(router);
}
