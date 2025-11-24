import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "products_bundles" DROP CONSTRAINT "products_bundles_product_id_products_id_fk";
  
  DROP INDEX "products_bundles_product_idx";
  ALTER TABLE "products_bundles" DROP COLUMN "product_id";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "products_bundles" ADD COLUMN "product_id" integer;
  ALTER TABLE "products_bundles" ADD CONSTRAINT "products_bundles_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "products_bundles_product_idx" ON "products_bundles" USING btree ("product_id");`)
}
