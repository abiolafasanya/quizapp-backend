import { Request, Response } from "express";
import { quizService } from "./service";
import { listSchema, questionBodySchema, quizSubmitSchema } from "./validation";
import { ListQuestionsQuery } from "../../types/pagination";
import { normalizeListParams } from "../../common/utils/normalize";

class QuizController {
  getAll = async (
    req: Request<{}, any, any, ListQuestionsQuery>,
    res: Response
  ) => {
    const opts = normalizeListParams(req.query);
    const { value, error } = listSchema.validate(opts, { convert: true });
    if (error)
      return res.status(400).json({ status: false, message: error.message });
    const result = await quizService.getAllQuestions(value);

    res.json({
      status: true,
      data: result.data, // array of questions (with options)
      meta: result.meta, // { totalCount, pageSize, currentPage, totalPages, ... }
    });
  };

  create = async (req: Request, res: Response) => {
    const { error, value } = questionBodySchema.validate(req.body, {
      abortEarly: false,
    });
    if (error)
      return res.status(400).json({
        status: false,
        message: "Validation error",
        errors: error.details,
      });

    const question = await quizService.createQuestion(value);
    res.status(201).json({ status: true, data: question });
  };

  update = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const { error, value } = questionBodySchema.validate(req.body, {
      abortEarly: false,
    });
    if (error)
      return res.status(400).json({
        status: false,
        message: "Validation error",
        errors: error.details,
      });

    const updated = await quizService.updateQuestion(id, value);
    if (!updated)
      return res
        .status(404)
        .json({ status: false, message: "Question not found" });
    res.json({ status: true, data: updated });
  };

  remove = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const ok = await quizService.deleteQuestion(id);
    if (!ok)
      return res
        .status(404)
        .json({ status: false, message: "Question not found" });
    res.json({ status: true, message: "Deleted" });
  };

  start = async (_req: Request, res: Response) => {
    const data = await quizService.startQuiz();
    res.json({ status: true, data });
  };

  submit = async (req: Request, res: Response) => {
    const { error, value } = quizSubmitSchema.validate(req.body, {
      abortEarly: false,
    });
    if (error)
      return res.status(400).json({
        status: false,
        message: "Validation error",
        errors: error.details,
      });

    const userId = req?.user?.id ?? null; // your auth middleware attaches req.user
    const result = await quizService.submitQuiz(
      userId,
      value.answers,
      value.timeTakenSec
    );
    res.json({ status: true, data: result });
  };
}

export default new QuizController();
