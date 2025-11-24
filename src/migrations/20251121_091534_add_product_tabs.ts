import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "products_competition_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"features" varchar NOT NULL,
  	"competition" boolean DEFAULT false
  );
  
  ALTER TABLE "products" ADD COLUMN "specs_description" jsonb;
  ALTER TABLE "products" ADD COLUMN "specs_membership" jsonb;
  ALTER TABLE "products" ADD COLUMN "specs_construction" jsonb;
  ALTER TABLE "products" ADD COLUMN "specs_dimensions_weight" jsonb;
  ALTER TABLE "products" ADD COLUMN "specs_specs" jsonb;
  ALTER TABLE "products_competition_list" ADD CONSTRAINT "products_competition_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "products_competition_list_order_idx" ON "products_competition_list" USING btree ("_order");
  CREATE INDEX "products_competition_list_parent_id_idx" ON "products_competition_list" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "products_competition_list" CASCADE;
  ALTER TABLE "products" DROP COLUMN "specs_description";
  ALTER TABLE "products" DROP COLUMN "specs_membership";
  ALTER TABLE "products" DROP COLUMN "specs_construction";
  ALTER TABLE "products" DROP COLUMN "specs_dimensions_weight";
  ALTER TABLE "products" DROP COLUMN "specs_specs";`)
}
