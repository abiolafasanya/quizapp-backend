// src/migrations/20250827-create-users.ts
import { DataTypes, literal, type Sequelize } from "@sequelize/core";

// Derive the QueryInterface instance type from Sequelize:
type QueryInterfaceOf<S extends Sequelize> = ReturnType<S["getQueryInterface"]>;

// If you don't want to import your actual Sequelize here, just use `any` for S:
type QueryInterface = QueryInterfaceOf<any>;

export const up = async ({ context }: { context: QueryInterface }) => {
  await context.createTable("users", {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
    },
    name: { type: DataTypes.STRING(120), allowNull: false },
    email: { type: DataTypes.STRING(160), allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    role: {
      type: DataTypes.ENUM("user", "admin"),
      allowNull: false,
      defaultValue: "user",
    },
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
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: literal("CURRENT_TIMESTAMP"),
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: literal("CURRENT_TIMESTAMP"),
    },
  });

  await context.addIndex("users", ["email"], {
    name: "users_email_unique",
    unique: true,
  });
};

export const down = async ({ context }: { context: QueryInterface }) => {
  await context.dropTable("users");

  // clean up the enum type that Postgres creates for `role`
  const sequelize = (context as any).sequelize;
  if (sequelize?.query) {
    await sequelize.query('DROP TYPE IF EXISTS "enum_users_role";');
  }
};
