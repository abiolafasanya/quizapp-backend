import Joi from "joi";

// Create / Update Question
export const questionBodySchema = Joi.object({
  text: Joi.string().trim().min(5).required(),
  options: Joi.array()
    .items(
      Joi.object({
        text: Joi.string().trim().min(1).required(),
        isCorrect: Joi.boolean().required(),
      })
    )
    .length(4) // exactly 4 options
    .required()
    .custom((arr, helpers) => {
      const correct = arr.filter((o: any) => o.isCorrect === true).length;
      if (correct !== 1) {
        return helpers.error("any.invalid", {
          message: "Exactly one option must be marked as correct",
        });
      }
      return arr;
    }),
  isActive: Joi.boolean().optional(),
});

// Submit Quiz
export const quizSubmitSchema = Joi.object({
  // answers: [{ questionId, optionId }]
  answers: Joi.array()
    .items(
      Joi.object({
        questionId: Joi.number().integer().required(),
        optionId: Joi.number().integer().required(),
      })
    )
    .min(1)
    .required(),
  timeTakenSec: Joi.number().integer().min(0).required(),
});

export const listSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  order: Joi.string().valid("ASC", "DESC").default("ASC"),
  activeOnly: Joi.boolean().default(false),
  lean: Joi.boolean().default(false),
});
