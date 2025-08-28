import path from "node:path";
import fs from "node:fs";
import { sequelize } from "../connection";

async function main() {
  try {
    // point to the project root SQL
    const sqlPath = path.resolve(process.cwd(), "questions.sql");
    const sql = fs.readFileSync(sqlPath, "utf8");

    await sequelize.query(sql);
    console.log("✅ Seed completed");
  } catch (err) {
    console.error("❌ Seed failed", err);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

main();
