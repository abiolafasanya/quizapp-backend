import { Order, Transaction } from "@sequelize/core";
import { sequelize } from "../../common/database/connection";
import { Question, QuestionOption, QuizAttempt } from "./model";
import { paginate } from "../../common/utils/pagination";

export class QuizService {
  // async getAllQuestions() {
  //   return Question.findAll({
  //     include: [
  //       {
  //         model: QuestionOption,
  //         as: "options",
  //         attributes: ["id", "text", "isCorrect"],
  //       },
  //     ],
  //     order: [["id", "ASC"]],
  //   });
  // }

  async getAllQuestions(params?: {
    page?: number | string;
    limit?: number | string;
    activeOnly?: boolean;
    lean?: boolean;
    order?: "ASC" | "DESC";
  }) {
    const page = Number(params?.page ?? 1) || 1;
    const limit = Math.min(Number(params?.limit ?? 10) || 10, 100); // cap to 100
    const orderDir: "ASC" | "DESC" = params?.order === "DESC" ? "DESC" : "ASC";

    // Optional filter: only active questions
    const where: any = params?.activeOnly ? { isActive: true } : {};

    const sort: Order = [["id", orderDir]];

    return paginate(Question, where, {
      page,
      limit,
      sort,
      // if you don’t need model instances, set lean: true for perf
      lean: params?.lean ?? false,
      populate: [
        {
          model: QuestionOption,
          as:
            "question_options" in Question.associations
              ? "question_options"
              : "options", // pick whichever alias you used
          attributes: ["id", "text", "isCorrect"],
        },
      ],
      // distinct is auto-enabled by your utility when populate is provided
      // paranoid: true, // keep default
    });
  }

  async createQuestion(payload: {
    text: string;
    options: { text: string; isCorrect: boolean }[];
    isActive?: boolean;
  }) {
    return sequelize.transaction(async (t) => {
      const q = await Question.create(
        { text: payload.text, isActive: payload.isActive ?? true },
        { transaction: t }
      );
      for (const opt of payload.options) {
        await QuestionOption.create(
          { questionId: q.id, text: opt.text, isCorrect: opt.isCorrect },
          { transaction: t }
        );
      }
      return Question.findByPk(q.id, {
        include: [
          {
            model: QuestionOption,
            as: "options",
            attributes: ["id", "text", "isCorrect"],
          },
        ],
        transaction: t,
      });
    });
  }

  async updateQuestion(
    id: number,
    payload: {
      text: string;
      options: { id?: number; text: string; isCorrect: boolean }[];
      isActive?: boolean;
    }
  ) {
    return sequelize.transaction(async (t: Transaction) => {
      const q = await Question.findByPk(id, { transaction: t });
      if (!q) return null;

      q.text = payload.text;
      if (typeof payload.isActive === "boolean") q.isActive = payload.isActive;
      await q.save({ transaction: t });

      // Simplest approach: replace all options
      await QuestionOption.destroy({
        where: { questionId: q.id },
        transaction: t,
      });
      for (const opt of payload.options) {
        await QuestionOption.create(
          { questionId: q.id, text: opt.text, isCorrect: opt.isCorrect },
          { transaction: t }
        );
      }

      return Question.findByPk(q.id, {
        include: [
          {
            model: QuestionOption,
            as: "options",
            attributes: ["id", "text", "isCorrect"],
          },
        ],
        transaction: t,
      });
    });
  }

  async deleteQuestion(id: number) {
    return sequelize.transaction(async (t) => {
      const count = await Question.destroy({ where: { id }, transaction: t });
      return count > 0;
    });
  }

  async startQuiz() {
    // Only active questions; DO NOT expose which option is correct
    const questions = await Question.findAll({
      where: { isActive: true },
      include: [
        { model: QuestionOption, as: "options", attributes: ["id", "text"] },
      ],
      order: [["id", "ASC"]],
    });
    return questions.map((q) => ({
      id: q.id,
      text: q.text,
      options: q.options?.map((o) => ({ id: o.id, text: o.text })) ?? [],
    }));
  }

  async submitQuiz(
    userId: number | null,
    answers: { questionId: number; optionId: number }[],
    timeTakenSec: number
  ) {
    const qIds = answers.map((a) => a.questionId);
    const all = await Question.findAll({
      where: { id: qIds },
      include: [
        {
          model: QuestionOption,
          as: "options",
          attributes: ["id", "isCorrect"],
        },
      ],
    });

    const byId = new Map<number, Question>();
    all.forEach((q) => byId.set(q.id, q));

    let correctCount = 0;
    const detail = answers.map((a) => {
      const q = byId.get(a.questionId);
      const correctOpt = q?.options?.find((o) => o.isCorrect);
      const isCorrect = correctOpt?.id === a.optionId;
      if (isCorrect) correctCount += 1;
      return {
        questionId: a.questionId,
        chosenOptionId: a.optionId,
        correctOptionId: correctOpt?.id ?? null,
        isCorrect,
      };
    });

    const totalQuestions = answers.length;

    // Persist attempt (no per-answer table needed for this assessment)
    await QuizAttempt.create({
      userId: userId ?? null,
      totalQuestions,
      correctCount,
      timeTakenSec,
    });

    return {
      totalQuestions,
      correctCount,
      score: Math.round((correctCount / Math.max(totalQuestions, 1)) * 100),
      timeTakenSec,
      detail, // useful for a results page
    };
  }
}

export const quizService = new QuizService();
