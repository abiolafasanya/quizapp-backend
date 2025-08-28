import {
  DataTypes,
  Model,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
} from "@sequelize/core";
import bcrypt from "bcrypt";
import { sequelize } from "../../common/database/connection";

export interface UserAttrs {
  id: number;
  name: string;
  email: string;
  password: string; // hashed
  role: "user" | "admin";
  resetPasswordToken?: string | undefined;
  resetPasswordExpires?: number | undefined;
  createdAt?: Date;
  updatedAt?: Date;
}

export class User
  extends Model<InferAttributes<User>, InferCreationAttributes<User>>
  implements UserAttrs
{
  declare id: CreationOptional<number>;
  declare name: string;
  declare email: string;
  declare password: string;
  declare role: "user" | "admin";
  declare resetPasswordToken: CreationOptional<string>;
  declare resetPasswordExpires: CreationOptional<number>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;

  async comparePassword(candidate: string) {
    return bcrypt.compare(candidate, this.password);
  }
}

User.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

    name: { type: DataTypes.STRING(120), allowNull: false },

    email: {
      type: DataTypes.STRING(160),
      allowNull: false,
      unique: true,
      validate: { isEmail: true },
      set(val: string) {
        this.setDataValue("email", val?.toLowerCase().trim());
      },
    },

    password: { type: DataTypes.STRING, allowNull: false }, // store hash

    role: {
      type: DataTypes.ENUM("user", "admin"),
      allowNull: false,
      defaultValue: "user",
    },

    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
    resetPasswordToken: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: null,
    },
    resetPasswordExpires: {
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: null,
    },
  },
  {
    sequelize,
    modelName: "User",
    tableName: "users",
    defaultScope: {
      attributes: { exclude: ["password"] },
    },
    scopes: {
      // IMPORTANT: include password for auth queries
      withPassword: { attributes: { include: ["password"] } },
    },
  }
);

// Typed hooks — use Model parameter and cast to User inside the hook

User.hooks.addListener("beforeCreate", async (user: User) => {
  const u = user as User;
  const salt = await bcrypt.genSalt(10);
  u.password = await bcrypt.hash(u.password, salt);
});

User.hooks.addListener("beforeUpdate", async (user: User) => {
  if (user.changed("password")) {
    const u = user as User;
    if (u.changed("password")) {
      const salt = await bcrypt.genSalt(10);
      u.password = await bcrypt.hash(u.password, salt);
    }
  }
});
