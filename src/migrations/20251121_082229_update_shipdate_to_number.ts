import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // Drop the old timestamp column and recreate as numeric
  await db.execute(sql`
   ALTER TABLE "products_bundles" DROP COLUMN IF EXISTS "ship_date";`)
  await db.execute(sql`
   ALTER TABLE "products_bundles" ADD COLUMN "ship_date" numeric;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  // Drop the numeric column and recreate as timestamp
  await db.execute(sql`
   ALTER TABLE "products_bundles" DROP COLUMN IF EXISTS "ship_date";`)
  await db.execute(sql`
   ALTER TABLE "products_bundles" ADD COLUMN "ship_date" timestamp(3) with time zone;`)
}
