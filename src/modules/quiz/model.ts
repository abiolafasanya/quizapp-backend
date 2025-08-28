import {
  DataTypes,
  Model,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
  Association,
  NonAttribute,
  HasManyAddAssociationMixin,
} from "@sequelize/core";
import { sequelize } from "../../common/database/connection";

// ---------- Question ----------
export interface QuestionAttrs {
  id: number;
  text: string;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export class Question
  extends Model<InferAttributes<Question>, InferCreationAttributes<Question>>
  implements QuestionAttrs
{
  declare id: CreationOptional<number>;
  declare text: string;
  declare isActive: CreationOptional<boolean>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;

  // associations
  declare options?: NonAttribute<QuestionOption[]>;
  declare addOption: HasManyAddAssociationMixin<QuestionOption, number>;

  static associations: {
    options: Association<Question, QuestionOption>;
  };
}

Question.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    text: { type: DataTypes.TEXT, allowNull: false },
    isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  { sequelize, modelName: "Question", tableName: "questions" }
);

// ---------- QuestionOption ----------
export interface QuestionOptionAttrs {
  id: number;
  questionId: number;
  text: string;
  isCorrect: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export class QuestionOption
  extends Model<
    InferAttributes<QuestionOption>,
    InferCreationAttributes<QuestionOption>
  >
  implements QuestionOptionAttrs
{
  declare id: CreationOptional<number>;
  declare questionId: number;
  declare text: string;
  declare isCorrect: boolean;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

QuestionOption.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    questionId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: Question, key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    text: { type: DataTypes.TEXT, allowNull: false },
    isCorrect: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  { sequelize, modelName: "QuestionOption", tableName: "question_options" }
);

// ---------- QuizAttempt ----------
export class QuizAttempt extends Model<
  InferAttributes<QuizAttempt>,
  InferCreationAttributes<QuizAttempt>
> {
  declare id: CreationOptional<number>;
  declare userId: number | null; // allow null for anonymous
  declare totalQuestions: number;
  declare correctCount: number;
  declare timeTakenSec: number;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

QuizAttempt.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: true },
    totalQuestions: { type: DataTypes.INTEGER, allowNull: false },
    correctCount: { type: DataTypes.INTEGER, allowNull: false },
    timeTakenSec: { type: DataTypes.INTEGER, allowNull: false },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  { sequelize, modelName: "QuizAttempt", tableName: "quiz_attempts" }
);

// ---------- Relations ----------

Question.hasMany(QuestionOption, {
  as: "options",
  foreignKey: "questionId",
  sourceKey: "id",
  // constraints: true, // optional; defaults to true when FK exists
});

QuestionOption.belongsTo(Question, {
  as: "question",
  foreignKey: "questionId",
  targetKey: "id",
});
