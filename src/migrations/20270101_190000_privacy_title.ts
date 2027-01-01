import { type MigrateDownArgs, type MigrateUpArgs, sql } from '@payloadcms/db-postgres'

/** The moved privacy page kept its old search title. Cleared, it follows the page's own title. */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`UPDATE "pages" SET "meta_title" = NULL WHERE "slug" = 'privacy-policy' AND "meta_title" LIKE 'Privacy, in plain words%'`)
  await db.execute(sql`UPDATE "_pages_v" SET "version_meta_title" = NULL WHERE "latest" = true AND "version_slug" = 'privacy-policy' AND "version_meta_title" LIKE 'Privacy, in plain words%'`)
}

export async function down(_: MigrateDownArgs): Promise<void> {}
