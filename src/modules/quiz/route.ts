import { Router } from "express";
import QuizController from "./controller";
import { authenticate } from "../../common/middleware/auth";

export default function quizRoutes(router: Router) {
  // Protected CRUD
  router.get("/questions", authenticate, QuizController.getAll);
  router.post("/questions", authenticate, QuizController.create);
  router.put("/questions/:id", authenticate, QuizController.update);
  router.delete("/questions/:id", authenticate, QuizController.remove);

  router.get("/quiz/start",authenticate, QuizController.start);
  router.post("/quiz/submit", authenticate, QuizController.submit);
}
