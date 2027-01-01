import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_books_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__books_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "books_page_shelves_books" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"author" varchar,
  	"note" varchar,
  	"url" varchar,
  	"cover_id" integer
  );
  
  CREATE TABLE "books_page_shelves" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "books_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"strip_title" varchar,
  	"strip_button_label" varchar,
  	"strip_button_url" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_noindex" boolean DEFAULT false,
  	"_status" "enum_books_page_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_books_page_v_version_shelves_books" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"author" varchar,
  	"note" varchar,
  	"url" varchar,
  	"cover_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_books_page_v_version_shelves" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_books_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_title" varchar,
  	"version_text" varchar,
  	"version_strip_title" varchar,
  	"version_strip_button_label" varchar,
  	"version_strip_button_url" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version__status" "enum__books_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  ALTER TABLE "pages" ADD COLUMN "signed" boolean DEFAULT false;
  ALTER TABLE "_pages_v" ADD COLUMN "version_signed" boolean DEFAULT false;
  ALTER TABLE "site" ADD COLUMN "place" varchar;
  ALTER TABLE "_site_v" ADD COLUMN "version_place" varchar;
  ALTER TABLE "books_page_shelves_books" ADD CONSTRAINT "books_page_shelves_books_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "books_page_shelves_books" ADD CONSTRAINT "books_page_shelves_books_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."books_page_shelves"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "books_page_shelves" ADD CONSTRAINT "books_page_shelves_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."books_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "books_page" ADD CONSTRAINT "books_page_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_books_page_v_version_shelves_books" ADD CONSTRAINT "_books_page_v_version_shelves_books_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_books_page_v_version_shelves_books" ADD CONSTRAINT "_books_page_v_version_shelves_books_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_books_page_v_version_shelves"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_books_page_v_version_shelves" ADD CONSTRAINT "_books_page_v_version_shelves_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_books_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_books_page_v" ADD CONSTRAINT "_books_page_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "books_page_shelves_books_order_idx" ON "books_page_shelves_books" USING btree ("_order");
  CREATE INDEX "books_page_shelves_books_parent_id_idx" ON "books_page_shelves_books" USING btree ("_parent_id");
  CREATE INDEX "books_page_shelves_books_cover_idx" ON "books_page_shelves_books" USING btree ("cover_id");
  CREATE INDEX "books_page_shelves_order_idx" ON "books_page_shelves" USING btree ("_order");
  CREATE INDEX "books_page_shelves_parent_id_idx" ON "books_page_shelves" USING btree ("_parent_id");
  CREATE INDEX "books_page_meta_meta_image_idx" ON "books_page" USING btree ("meta_image_id");
  CREATE INDEX "books_page__status_idx" ON "books_page" USING btree ("_status");
  CREATE INDEX "_books_page_v_version_shelves_books_order_idx" ON "_books_page_v_version_shelves_books" USING btree ("_order");
  CREATE INDEX "_books_page_v_version_shelves_books_parent_id_idx" ON "_books_page_v_version_shelves_books" USING btree ("_parent_id");
  CREATE INDEX "_books_page_v_version_shelves_books_cover_idx" ON "_books_page_v_version_shelves_books" USING btree ("cover_id");
  CREATE INDEX "_books_page_v_version_shelves_order_idx" ON "_books_page_v_version_shelves" USING btree ("_order");
  CREATE INDEX "_books_page_v_version_shelves_parent_id_idx" ON "_books_page_v_version_shelves" USING btree ("_parent_id");
  CREATE INDEX "_books_page_v_version_meta_version_meta_image_idx" ON "_books_page_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_books_page_v_version_version__status_idx" ON "_books_page_v" USING btree ("version__status");
  CREATE INDEX "_books_page_v_created_at_idx" ON "_books_page_v" USING btree ("created_at");
  CREATE INDEX "_books_page_v_updated_at_idx" ON "_books_page_v" USING btree ("updated_at");
  CREATE INDEX "_books_page_v_latest_idx" ON "_books_page_v" USING btree ("latest");
  CREATE INDEX "_books_page_v_autosave_idx" ON "_books_page_v" USING btree ("autosave");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "books_page_shelves_books" CASCADE;
  DROP TABLE "books_page_shelves" CASCADE;
  DROP TABLE "books_page" CASCADE;
  DROP TABLE "_books_page_v_version_shelves_books" CASCADE;
  DROP TABLE "_books_page_v_version_shelves" CASCADE;
  DROP TABLE "_books_page_v" CASCADE;
  ALTER TABLE "pages" DROP COLUMN "signed";
  ALTER TABLE "_pages_v" DROP COLUMN "version_signed";
  ALTER TABLE "site" DROP COLUMN "place";
  ALTER TABLE "_site_v" DROP COLUMN "version_place";
  DROP TYPE "public"."enum_books_page_status";
  DROP TYPE "public"."enum__books_page_v_version_status";`)
}
