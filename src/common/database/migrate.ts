// scripts/migrate.ts
import { Umzug, SequelizeStorage } from "umzug";
import { sequelize } from "./connection";

const migrator = new Umzug({
  // ⬇️ v7: use queryInterface, not getQueryInterface()
  context: sequelize.queryInterface,
  storage: new SequelizeStorage({ sequelize }),
  logger: console,
  migrations: { glob: "src/common/database/migrations/*.ts" },
});

migrator
  .up()
  .then(() => {
    console.log("✔ migrations applied");
    process.exit(0);
  })
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
