import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."art_choice" AS ENUM('b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'd1', 'd2', 'd3', 'w4', 'w5', 'w6', 'w7', 'lookup', 'lookoff', 'mic', 'about', 'blogtop', 'scene');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_press_kind" AS ENUM('article', 'interview', 'podcast', 'video', 'talk', 'social');
  CREATE TYPE "public"."enum_press_opens" AS ENUM('link', 'page');
  CREATE TYPE "public"."enum_press_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__press_v_version_kind" AS ENUM('article', 'interview', 'podcast', 'video', 'talk', 'social');
  CREATE TYPE "public"."enum__press_v_version_opens" AS ENUM('link', 'page');
  CREATE TYPE "public"."enum__press_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_projects_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__projects_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_enquiries_status" AS ENUM('new', 'read', 'replied', 'won', 'closed', 'spam');
  CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'editor');
  CREATE TYPE "public"."enum_redirects_to_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_redirects_type" AS ENUM('307', '308');
  CREATE TYPE "public"."sign_colour" AS ENUM('cream', 'green', 'yellow', 'brick', 'night');
  CREATE TYPE "public"."enum_home_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__home_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_about_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__about_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_capabilities_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__capabilities_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_work_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__work_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_blog_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__blog_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_media_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__media_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_lab_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__lab_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_contact_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__contact_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_not_found_page_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__not_found_page_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"dek" varchar,
  	"cover_art" "art_choice",
  	"cover_alt" varchar,
  	"cover_upload_id" integer,
  	"body" jsonb,
  	"closing_title" varchar,
  	"closing_label" varchar,
  	"closing_url" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_noindex" boolean DEFAULT false,
  	"slug" varchar,
  	"live_slug" varchar,
  	"published_at" timestamp(3) with time zone,
  	"category_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "posts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"posts_id" integer
  );
  
  CREATE TABLE "_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_dek" varchar,
  	"version_cover_art" "art_choice",
  	"version_cover_alt" varchar,
  	"version_cover_upload_id" integer,
  	"version_body" jsonb,
  	"version_closing_title" varchar,
  	"version_closing_label" varchar,
  	"version_closing_url" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version_slug" varchar,
  	"version_live_slug" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_category_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_posts_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"posts_id" integer
  );
  
  CREATE TABLE "press" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"kind" "enum_press_kind" DEFAULT 'article',
  	"outlet" varchar,
  	"opens" "enum_press_opens" DEFAULT 'link',
  	"url" varchar,
  	"action" varchar,
  	"cover_art" "art_choice",
  	"cover_alt" varchar,
  	"cover_upload_id" integer,
  	"dek" varchar,
  	"body" jsonb,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_noindex" boolean DEFAULT false,
  	"slug" varchar,
  	"live_slug" varchar,
  	"published_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_press_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_press_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_kind" "enum__press_v_version_kind" DEFAULT 'article',
  	"version_outlet" varchar,
  	"version_opens" "enum__press_v_version_opens" DEFAULT 'link',
  	"version_url" varchar,
  	"version_action" varchar,
  	"version_cover_art" "art_choice",
  	"version_cover_alt" varchar,
  	"version_cover_upload_id" integer,
  	"version_dek" varchar,
  	"version_body" jsonb,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version_slug" varchar,
  	"version_live_slug" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__press_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "projects_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"term" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "projects_did_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_art" "art_choice",
  	"image_alt" varchar,
  	"image_upload_id" integer
  );
  
  CREATE TABLE "projects_changed_results" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"from" numeric,
  	"label" varchar,
  	"image_art" "art_choice",
  	"image_alt" varchar,
  	"image_upload_id" integer
  );
  
  CREATE TABLE "projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"title" varchar,
  	"summary" varchar,
  	"role" varchar,
  	"cover_art" "art_choice",
  	"cover_alt" varchar,
  	"cover_upload_id" integer,
  	"action" varchar DEFAULT 'See how it was done',
  	"soon" varchar DEFAULT 'Full story coming soon',
  	"intro" varchar,
  	"before" varchar,
  	"after" varchar,
  	"from" numeric,
  	"problem_title" varchar,
  	"problem_text" varchar,
  	"compare_title" varchar,
  	"compare_text" varchar,
  	"compare_before_image_art" "art_choice",
  	"compare_before_image_alt" varchar,
  	"compare_before_image_upload_id" integer,
  	"compare_after_image_art" "art_choice",
  	"compare_after_image_alt" varchar,
  	"compare_after_image_upload_id" integer,
  	"did_title" varchar,
  	"changed_title" varchar,
  	"body" jsonb,
  	"lesson_title" varchar,
  	"lesson_text" varchar,
  	"next_title" varchar,
  	"next_text" varchar,
  	"next_button_label" varchar,
  	"next_button_url" varchar,
  	"board_title" varchar,
  	"client" varchar,
  	"place" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_noindex" boolean DEFAULT false,
  	"slug" varchar,
  	"live_slug" varchar,
  	"type_id" integer,
  	"has_story" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_projects_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_projects_v_version_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"term" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_version_did_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_art" "art_choice",
  	"image_alt" varchar,
  	"image_upload_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_version_changed_results" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"from" numeric,
  	"label" varchar,
  	"image_art" "art_choice",
  	"image_alt" varchar,
  	"image_upload_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_title" varchar,
  	"version_summary" varchar,
  	"version_role" varchar,
  	"version_cover_art" "art_choice",
  	"version_cover_alt" varchar,
  	"version_cover_upload_id" integer,
  	"version_action" varchar DEFAULT 'See how it was done',
  	"version_soon" varchar DEFAULT 'Full story coming soon',
  	"version_intro" varchar,
  	"version_before" varchar,
  	"version_after" varchar,
  	"version_from" numeric,
  	"version_problem_title" varchar,
  	"version_problem_text" varchar,
  	"version_compare_title" varchar,
  	"version_compare_text" varchar,
  	"version_compare_before_image_art" "art_choice",
  	"version_compare_before_image_alt" varchar,
  	"version_compare_before_image_upload_id" integer,
  	"version_compare_after_image_art" "art_choice",
  	"version_compare_after_image_alt" varchar,
  	"version_compare_after_image_upload_id" integer,
  	"version_did_title" varchar,
  	"version_changed_title" varchar,
  	"version_body" jsonb,
  	"version_lesson_title" varchar,
  	"version_lesson_text" varchar,
  	"version_next_title" varchar,
  	"version_next_text" varchar,
  	"version_next_button_label" varchar,
  	"version_next_button_url" varchar,
  	"version_board_title" varchar,
  	"version_client" varchar,
  	"version_place" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version_slug" varchar,
  	"version_live_slug" varchar,
  	"version_type_id" integer,
  	"version_has_story" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__projects_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_small_url" varchar,
  	"sizes_small_width" numeric,
  	"sizes_small_height" numeric,
  	"sizes_small_mime_type" varchar,
  	"sizes_small_filesize" numeric,
  	"sizes_small_filename" varchar,
  	"sizes_medium_url" varchar,
  	"sizes_medium_width" numeric,
  	"sizes_medium_height" numeric,
  	"sizes_medium_mime_type" varchar,
  	"sizes_medium_filesize" numeric,
  	"sizes_medium_filename" varchar,
  	"sizes_large_url" varchar,
  	"sizes_large_width" numeric,
  	"sizes_large_height" numeric,
  	"sizes_large_mime_type" varchar,
  	"sizes_large_filesize" numeric,
  	"sizes_large_filename" varchar,
  	"sizes_share_url" varchar,
  	"sizes_share_width" numeric,
  	"sizes_share_height" numeric,
  	"sizes_share_mime_type" varchar,
  	"sizes_share_filesize" numeric,
  	"sizes_share_filename" varchar
  );
  
  CREATE TABLE "categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"title" varchar NOT NULL,
  	"description" varchar,
  	"slug" varchar NOT NULL,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_noindex" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "work_types" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"note" varchar,
  	"body" jsonb,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_noindex" boolean DEFAULT false,
  	"slug" varchar,
  	"live_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_note" varchar,
  	"version_body" jsonb,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version_slug" varchar,
  	"version_live_slug" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "enquiries" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"email" varchar,
  	"message" varchar,
  	"topic" varchar,
  	"budget" varchar,
  	"timing" varchar,
  	"page" varchar,
  	"source" varchar,
  	"status" "enum_enquiries_status" DEFAULT 'new' NOT NULL,
  	"notes" varchar,
  	"sender" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"role" "enum_users_role" DEFAULT 'editor' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"to_type" "enum_redirects_to_type" DEFAULT 'reference',
  	"to_url" varchar,
  	"type" "enum_redirects_type" NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"posts_id" integer,
  	"projects_id" integer,
  	"press_id" integer,
  	"pages_id" integer
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"posts_id" integer,
  	"press_id" integer,
  	"projects_id" integer,
  	"media_id" integer,
  	"categories_id" integer,
  	"work_types_id" integer,
  	"pages_id" integer,
  	"enquiries_id" integer,
  	"users_id" integer,
  	"redirects_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "home_results" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"from" numeric,
  	"label" varchar,
  	"image_art" "art_choice",
  	"image_alt" varchar,
  	"image_upload_id" integer
  );
  
  CREATE TABLE "home_signs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"big" varchar,
  	"small" varchar,
  	"colour" "sign_colour" DEFAULT 'cream',
  	"name" varchar,
  	"role" varchar,
  	"when" varchar,
  	"what" varchar,
  	"x" numeric DEFAULT 0,
  	"y" numeric DEFAULT 84,
  	"w" numeric DEFAULT 30,
  	"h" numeric DEFAULT 12,
  	"size" numeric DEFAULT 5
  );
  
  CREATE TABLE "home" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_title" varchar,
  	"hero_text" varchar,
  	"hero_primary_label" varchar,
  	"hero_primary_url" varchar,
  	"hero_secondary_label" varchar,
  	"hero_secondary_url" varchar,
  	"hero_picture_alt" varchar,
  	"hero_show_switch" boolean DEFAULT true,
  	"hero_scene_label" varchar,
  	"hero_look_label" varchar,
  	"hero_look_one" varchar,
  	"hero_look_two" varchar,
  	"claim" varchar,
  	"claim_text" varchar,
  	"signs_title" varchar,
  	"signs_link_label" varchar,
  	"signs_link_url" varchar,
  	"feature_title" varchar,
  	"feature_text" varchar,
  	"feature_before" varchar,
  	"feature_after" varchar,
  	"feature_from" numeric,
  	"feature_button_label" varchar,
  	"feature_button_url" varchar,
  	"feature_image_art" "art_choice",
  	"feature_image_alt" varchar,
  	"feature_image_upload_id" integer,
  	"offers_title" varchar,
  	"blog_title" varchar,
  	"blog_text" varchar,
  	"blog_button_label" varchar,
  	"blog_button_url" varchar,
  	"lab_title" varchar,
  	"lab_text" varchar,
  	"lab_link_label" varchar,
  	"lab_link_url" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_noindex" boolean DEFAULT false,
  	"_status" "enum_home_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "home_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"posts_id" integer
  );
  
  CREATE TABLE "_home_v_version_results" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"from" numeric,
  	"label" varchar,
  	"image_art" "art_choice",
  	"image_alt" varchar,
  	"image_upload_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_version_signs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"big" varchar,
  	"small" varchar,
  	"colour" "sign_colour" DEFAULT 'cream',
  	"name" varchar,
  	"role" varchar,
  	"when" varchar,
  	"what" varchar,
  	"x" numeric DEFAULT 0,
  	"y" numeric DEFAULT 84,
  	"w" numeric DEFAULT 30,
  	"h" numeric DEFAULT 12,
  	"size" numeric DEFAULT 5,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_title" varchar,
  	"version_hero_text" varchar,
  	"version_hero_primary_label" varchar,
  	"version_hero_primary_url" varchar,
  	"version_hero_secondary_label" varchar,
  	"version_hero_secondary_url" varchar,
  	"version_hero_picture_alt" varchar,
  	"version_hero_show_switch" boolean DEFAULT true,
  	"version_hero_scene_label" varchar,
  	"version_hero_look_label" varchar,
  	"version_hero_look_one" varchar,
  	"version_hero_look_two" varchar,
  	"version_claim" varchar,
  	"version_claim_text" varchar,
  	"version_signs_title" varchar,
  	"version_signs_link_label" varchar,
  	"version_signs_link_url" varchar,
  	"version_feature_title" varchar,
  	"version_feature_text" varchar,
  	"version_feature_before" varchar,
  	"version_feature_after" varchar,
  	"version_feature_from" numeric,
  	"version_feature_button_label" varchar,
  	"version_feature_button_url" varchar,
  	"version_feature_image_art" "art_choice",
  	"version_feature_image_alt" varchar,
  	"version_feature_image_upload_id" integer,
  	"version_offers_title" varchar,
  	"version_blog_title" varchar,
  	"version_blog_text" varchar,
  	"version_blog_button_label" varchar,
  	"version_blog_button_url" varchar,
  	"version_lab_title" varchar,
  	"version_lab_text" varchar,
  	"version_lab_link_label" varchar,
  	"version_lab_link_url" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version__status" "enum__home_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_home_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"posts_id" integer
  );
  
  CREATE TABLE "about_beliefs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "about_road" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "about" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_art" "art_choice",
  	"image_alt" varchar,
  	"image_upload_id" integer,
  	"story_title" varchar,
  	"story" varchar,
  	"languages" varchar,
  	"beliefs_title" varchar,
  	"road_title" varchar,
  	"education" varchar,
  	"primary_label" varchar,
  	"primary_url" varchar,
  	"secondary_label" varchar,
  	"secondary_url" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_noindex" boolean DEFAULT false,
  	"_status" "enum_about_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_about_v_version_beliefs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_v_version_road" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_about_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_title" varchar,
  	"version_text" varchar,
  	"version_image_art" "art_choice",
  	"version_image_alt" varchar,
  	"version_image_upload_id" integer,
  	"version_story_title" varchar,
  	"version_story" varchar,
  	"version_languages" varchar,
  	"version_beliefs_title" varchar,
  	"version_road_title" varchar,
  	"version_education" varchar,
  	"version_primary_label" varchar,
  	"version_primary_url" varchar,
  	"version_secondary_label" varchar,
  	"version_secondary_url" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version__status" "enum__about_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "capabilities_offers_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "capabilities_offers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"short" varchar,
  	"quote" varchar,
  	"text" varchar,
  	"expect" varchar,
  	"primary_label" varchar,
  	"primary_url" varchar,
  	"secondary_label" varchar,
  	"secondary_url" varchar,
  	"image_art" "art_choice",
  	"image_alt" varchar,
  	"image_upload_id" integer
  );
  
  CREATE TABLE "capabilities_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "capabilities_no" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "capabilities" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_art" "art_choice",
  	"image_alt" varchar,
  	"image_upload_id" integer,
  	"steps_title" varchar,
  	"no_title" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_noindex" boolean DEFAULT false,
  	"_status" "enum_capabilities_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_capabilities_v_version_offers_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_capabilities_v_version_offers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"short" varchar,
  	"quote" varchar,
  	"text" varchar,
  	"expect" varchar,
  	"primary_label" varchar,
  	"primary_url" varchar,
  	"secondary_label" varchar,
  	"secondary_url" varchar,
  	"image_art" "art_choice",
  	"image_alt" varchar,
  	"image_upload_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_capabilities_v_version_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_capabilities_v_version_no" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_capabilities_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_title" varchar,
  	"version_text" varchar,
  	"version_image_art" "art_choice",
  	"version_image_alt" varchar,
  	"version_image_upload_id" integer,
  	"version_steps_title" varchar,
  	"version_no_title" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version__status" "enum__capabilities_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "work_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_art" "art_choice",
  	"image_alt" varchar,
  	"image_upload_id" integer,
  	"all_label" varchar DEFAULT 'All',
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_noindex" boolean DEFAULT false,
  	"_status" "enum_work_page_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_work_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_title" varchar,
  	"version_text" varchar,
  	"version_image_art" "art_choice",
  	"version_image_alt" varchar,
  	"version_image_upload_id" integer,
  	"version_all_label" varchar DEFAULT 'All',
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version__status" "enum__work_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "blog_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_art" "art_choice",
  	"image_alt" varchar,
  	"image_upload_id" integer,
  	"all_label" varchar DEFAULT 'All',
  	"search_label" varchar DEFAULT 'Search',
  	"empty_title" varchar,
  	"empty_text" varchar,
  	"empty_button" varchar,
  	"related_title" varchar,
  	"author_note" varchar,
  	"strip_title" varchar,
  	"strip_button_label" varchar,
  	"strip_button_url" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_noindex" boolean DEFAULT false,
  	"_status" "enum_blog_page_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_blog_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_title" varchar,
  	"version_text" varchar,
  	"version_image_art" "art_choice",
  	"version_image_alt" varchar,
  	"version_image_upload_id" integer,
  	"version_all_label" varchar DEFAULT 'All',
  	"version_search_label" varchar DEFAULT 'Search',
  	"version_empty_title" varchar,
  	"version_empty_text" varchar,
  	"version_empty_button" varchar,
  	"version_related_title" varchar,
  	"version_author_note" varchar,
  	"version_strip_title" varchar,
  	"version_strip_button_label" varchar,
  	"version_strip_button_url" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version__status" "enum__blog_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "media_page_stage_topics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "media_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"image_art" "art_choice",
  	"image_alt" varchar,
  	"image_upload_id" integer,
  	"stage_title" varchar,
  	"stage_text" varchar,
  	"stage_button_label" varchar,
  	"stage_button_url" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_noindex" boolean DEFAULT false,
  	"_status" "enum_media_page_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_media_page_v_version_stage_topics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_media_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_title" varchar,
  	"version_text" varchar,
  	"version_image_art" "art_choice",
  	"version_image_alt" varchar,
  	"version_image_upload_id" integer,
  	"version_stage_title" varchar,
  	"version_stage_text" varchar,
  	"version_stage_button_label" varchar,
  	"version_stage_button_url" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version__status" "enum__media_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "lab_page_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" varchar,
  	"title" varchar,
  	"text" varchar,
  	"verdict" varchar,
  	"link_label" varchar,
  	"link_url" varchar,
  	"image_art" "art_choice",
  	"image_alt" varchar,
  	"image_upload_id" integer
  );
  
  CREATE TABLE "lab_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"button_label" varchar,
  	"button_url" varchar,
  	"strip_title" varchar,
  	"strip_button_label" varchar,
  	"strip_button_url" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_noindex" boolean DEFAULT false,
  	"_status" "enum_lab_page_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_lab_page_v_version_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" varchar,
  	"title" varchar,
  	"text" varchar,
  	"verdict" varchar,
  	"link_label" varchar,
  	"link_url" varchar,
  	"image_art" "art_choice",
  	"image_alt" varchar,
  	"image_upload_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_lab_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_title" varchar,
  	"version_text" varchar,
  	"version_button_label" varchar,
  	"version_button_url" varchar,
  	"version_strip_title" varchar,
  	"version_strip_button_label" varchar,
  	"version_strip_button_url" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version__status" "enum__lab_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "contact_page_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "contact_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"email_lead" varchar,
  	"steps_title" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_noindex" boolean DEFAULT false,
  	"_status" "enum_contact_page_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_contact_page_v_version_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_contact_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_title" varchar,
  	"version_text" varchar,
  	"version_email_lead" varchar,
  	"version_steps_title" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version__status" "enum__contact_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "not_found_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"primary_label" varchar,
  	"primary_url" varchar,
  	"secondary_label" varchar,
  	"secondary_url" varchar,
  	"image_art" "art_choice",
  	"image_alt" varchar,
  	"image_upload_id" integer,
  	"_status" "enum_not_found_page_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_not_found_page_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_title" varchar,
  	"version_text" varchar,
  	"version_primary_label" varchar,
  	"version_primary_url" varchar,
  	"version_secondary_label" varchar,
  	"version_secondary_url" varchar,
  	"version_image_art" "art_choice",
  	"version_image_alt" varchar,
  	"version_image_upload_id" integer,
  	"version__status" "enum__not_found_page_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "form_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name_label" varchar,
  	"email_label" varchar,
  	"message_label" varchar,
  	"topic_label" varchar,
  	"more_label" varchar,
  	"budget_label" varchar,
  	"timing_label" varchar,
  	"button" varchar,
  	"sending" varchar,
  	"privacy_label" varchar,
  	"privacy_url" varchar,
  	"privacy_note" varchar,
  	"done_title" varchar,
  	"done_text" varchar,
  	"errors_name" varchar,
  	"errors_email" varchar,
  	"errors_message" varchar,
  	"errors_failed" varchar,
  	"board_title" varchar,
  	"board_email_lead" varchar,
  	"notify" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "form_settings_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_form_settings_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_name_label" varchar,
  	"version_email_label" varchar,
  	"version_message_label" varchar,
  	"version_topic_label" varchar,
  	"version_more_label" varchar,
  	"version_budget_label" varchar,
  	"version_timing_label" varchar,
  	"version_button" varchar,
  	"version_sending" varchar,
  	"version_privacy_label" varchar,
  	"version_privacy_url" varchar,
  	"version_privacy_note" varchar,
  	"version_done_title" varchar,
  	"version_done_text" varchar,
  	"version_errors_name" varchar,
  	"version_errors_email" varchar,
  	"version_errors_message" varchar,
  	"version_errors_failed" varchar,
  	"version_board_title" varchar,
  	"version_board_email_lead" varchar,
  	"version_notify" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_form_settings_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "site_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "site" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"job_title" varchar,
  	"about" varchar,
  	"email" varchar NOT NULL,
  	"city" varchar,
  	"country" varchar,
  	"indexing" boolean DEFAULT true,
  	"share_image_id" integer,
  	"google_verification" varchar,
  	"bing_verification" varchar,
  	"ga4" varchar,
  	"clarity" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_site_v_version_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_name" varchar NOT NULL,
  	"version_job_title" varchar,
  	"version_about" varchar,
  	"version_email" varchar NOT NULL,
  	"version_city" varchar,
  	"version_country" varchar,
  	"version_indexing" boolean DEFAULT true,
  	"version_share_image_id" integer,
  	"version_google_verification" varchar,
  	"version_bing_verification" varchar,
  	"version_ga4" varchar,
  	"version_clarity" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_site_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "navigation_main" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_extra" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_footer_first" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_footer_last" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "navigation" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"button_label" varchar,
  	"button_url" varchar,
  	"phone_button_label" varchar,
  	"phone_button_url" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_navigation_v_version_main" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_navigation_v_version_extra" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_navigation_v_version_footer_first" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_navigation_v_version_footer_last" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_navigation_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_button_label" varchar,
  	"version_button_url" varchar,
  	"version_phone_button_label" varchar,
  	"version_phone_button_url" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "posts" ADD CONSTRAINT "posts_cover_upload_id_media_id_fk" FOREIGN KEY ("cover_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_cover_upload_id_media_id_fk" FOREIGN KEY ("version_cover_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_category_id_categories_id_fk" FOREIGN KEY ("version_category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "press" ADD CONSTRAINT "press_cover_upload_id_media_id_fk" FOREIGN KEY ("cover_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "press" ADD CONSTRAINT "press_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_press_v" ADD CONSTRAINT "_press_v_parent_id_press_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."press"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_press_v" ADD CONSTRAINT "_press_v_version_cover_upload_id_media_id_fk" FOREIGN KEY ("version_cover_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_press_v" ADD CONSTRAINT "_press_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_facts" ADD CONSTRAINT "projects_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_did_steps" ADD CONSTRAINT "projects_did_steps_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_did_steps" ADD CONSTRAINT "projects_did_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_changed_results" ADD CONSTRAINT "projects_changed_results_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_changed_results" ADD CONSTRAINT "projects_changed_results_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_cover_upload_id_media_id_fk" FOREIGN KEY ("cover_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_compare_before_image_upload_id_media_id_fk" FOREIGN KEY ("compare_before_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_compare_after_image_upload_id_media_id_fk" FOREIGN KEY ("compare_after_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_type_id_work_types_id_fk" FOREIGN KEY ("type_id") REFERENCES "public"."work_types"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_version_facts" ADD CONSTRAINT "_projects_v_version_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_did_steps" ADD CONSTRAINT "_projects_v_version_did_steps_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_version_did_steps" ADD CONSTRAINT "_projects_v_version_did_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_changed_results" ADD CONSTRAINT "_projects_v_version_changed_results_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_version_changed_results" ADD CONSTRAINT "_projects_v_version_changed_results_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_parent_id_projects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_cover_upload_id_media_id_fk" FOREIGN KEY ("version_cover_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_compare_before_image_upload_id_media_id_fk" FOREIGN KEY ("version_compare_before_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_compare_after_image_upload_id_media_id_fk" FOREIGN KEY ("version_compare_after_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_type_id_work_types_id_fk" FOREIGN KEY ("version_type_id") REFERENCES "public"."work_types"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "categories" ADD CONSTRAINT "categories_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_press_fk" FOREIGN KEY ("press_id") REFERENCES "public"."press"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_press_fk" FOREIGN KEY ("press_id") REFERENCES "public"."press"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_work_types_fk" FOREIGN KEY ("work_types_id") REFERENCES "public"."work_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_enquiries_fk" FOREIGN KEY ("enquiries_id") REFERENCES "public"."enquiries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_results" ADD CONSTRAINT "home_results_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_results" ADD CONSTRAINT "home_results_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_signs" ADD CONSTRAINT "home_signs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_feature_image_upload_id_media_id_fk" FOREIGN KEY ("feature_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_results" ADD CONSTRAINT "_home_v_version_results_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_version_results" ADD CONSTRAINT "_home_v_version_results_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_signs" ADD CONSTRAINT "_home_v_version_signs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_feature_image_upload_id_media_id_fk" FOREIGN KEY ("version_feature_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_rels" ADD CONSTRAINT "_home_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_rels" ADD CONSTRAINT "_home_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_beliefs" ADD CONSTRAINT "about_beliefs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_road" ADD CONSTRAINT "about_road_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about" ADD CONSTRAINT "about_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about" ADD CONSTRAINT "about_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_about_v_version_beliefs" ADD CONSTRAINT "_about_v_version_beliefs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_v_version_road" ADD CONSTRAINT "_about_v_version_road_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_about_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_about_v" ADD CONSTRAINT "_about_v_version_image_upload_id_media_id_fk" FOREIGN KEY ("version_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_about_v" ADD CONSTRAINT "_about_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "capabilities_offers_items" ADD CONSTRAINT "capabilities_offers_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."capabilities_offers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "capabilities_offers" ADD CONSTRAINT "capabilities_offers_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "capabilities_offers" ADD CONSTRAINT "capabilities_offers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "capabilities_steps" ADD CONSTRAINT "capabilities_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "capabilities_no" ADD CONSTRAINT "capabilities_no_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "capabilities" ADD CONSTRAINT "capabilities_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "capabilities" ADD CONSTRAINT "capabilities_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_capabilities_v_version_offers_items" ADD CONSTRAINT "_capabilities_v_version_offers_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_capabilities_v_version_offers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_capabilities_v_version_offers" ADD CONSTRAINT "_capabilities_v_version_offers_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_capabilities_v_version_offers" ADD CONSTRAINT "_capabilities_v_version_offers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_capabilities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_capabilities_v_version_steps" ADD CONSTRAINT "_capabilities_v_version_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_capabilities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_capabilities_v_version_no" ADD CONSTRAINT "_capabilities_v_version_no_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_capabilities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_capabilities_v" ADD CONSTRAINT "_capabilities_v_version_image_upload_id_media_id_fk" FOREIGN KEY ("version_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_capabilities_v" ADD CONSTRAINT "_capabilities_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "work_page" ADD CONSTRAINT "work_page_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "work_page" ADD CONSTRAINT "work_page_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_work_page_v" ADD CONSTRAINT "_work_page_v_version_image_upload_id_media_id_fk" FOREIGN KEY ("version_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_work_page_v" ADD CONSTRAINT "_work_page_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blog_page" ADD CONSTRAINT "blog_page_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blog_page" ADD CONSTRAINT "blog_page_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_blog_page_v" ADD CONSTRAINT "_blog_page_v_version_image_upload_id_media_id_fk" FOREIGN KEY ("version_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_blog_page_v" ADD CONSTRAINT "_blog_page_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "media_page_stage_topics" ADD CONSTRAINT "media_page_stage_topics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."media_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_page" ADD CONSTRAINT "media_page_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "media_page" ADD CONSTRAINT "media_page_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_media_page_v_version_stage_topics" ADD CONSTRAINT "_media_page_v_version_stage_topics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_media_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_media_page_v" ADD CONSTRAINT "_media_page_v_version_image_upload_id_media_id_fk" FOREIGN KEY ("version_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_media_page_v" ADD CONSTRAINT "_media_page_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lab_page_items" ADD CONSTRAINT "lab_page_items_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lab_page_items" ADD CONSTRAINT "lab_page_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."lab_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lab_page" ADD CONSTRAINT "lab_page_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_page_v_version_items" ADD CONSTRAINT "_lab_page_v_version_items_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lab_page_v_version_items" ADD CONSTRAINT "_lab_page_v_version_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_lab_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lab_page_v" ADD CONSTRAINT "_lab_page_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contact_page_steps" ADD CONSTRAINT "contact_page_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_page" ADD CONSTRAINT "contact_page_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_contact_page_v_version_steps" ADD CONSTRAINT "_contact_page_v_version_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_contact_page_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contact_page_v" ADD CONSTRAINT "_contact_page_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "not_found_page" ADD CONSTRAINT "not_found_page_image_upload_id_media_id_fk" FOREIGN KEY ("image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_not_found_page_v" ADD CONSTRAINT "_not_found_page_v_version_image_upload_id_media_id_fk" FOREIGN KEY ("version_image_upload_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "form_settings_texts" ADD CONSTRAINT "form_settings_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."form_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_form_settings_v_texts" ADD CONSTRAINT "_form_settings_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_form_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_socials" ADD CONSTRAINT "site_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site" ADD CONSTRAINT "site_share_image_id_media_id_fk" FOREIGN KEY ("share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_texts" ADD CONSTRAINT "site_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_socials" ADD CONSTRAINT "_site_v_version_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v" ADD CONSTRAINT "_site_v_version_share_image_id_media_id_fk" FOREIGN KEY ("version_share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v_texts" ADD CONSTRAINT "_site_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_main" ADD CONSTRAINT "navigation_main_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_extra" ADD CONSTRAINT "navigation_extra_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_footer_first" ADD CONSTRAINT "navigation_footer_first_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_footer_last" ADD CONSTRAINT "navigation_footer_last_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_main" ADD CONSTRAINT "_navigation_v_version_main_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_extra" ADD CONSTRAINT "_navigation_v_version_extra_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_footer_first" ADD CONSTRAINT "_navigation_v_version_footer_first_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_footer_last" ADD CONSTRAINT "_navigation_v_version_footer_last_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "posts_cover_cover_upload_idx" ON "posts" USING btree ("cover_upload_id");
  CREATE INDEX "posts_meta_meta_image_idx" ON "posts" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
  CREATE INDEX "posts_published_at_idx" ON "posts" USING btree ("published_at");
  CREATE INDEX "posts_category_idx" ON "posts" USING btree ("category_id");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
  CREATE INDEX "posts_rels_order_idx" ON "posts_rels" USING btree ("order");
  CREATE INDEX "posts_rels_parent_idx" ON "posts_rels" USING btree ("parent_id");
  CREATE INDEX "posts_rels_path_idx" ON "posts_rels" USING btree ("path");
  CREATE INDEX "posts_rels_posts_id_idx" ON "posts_rels" USING btree ("posts_id");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_cover_version_cover_upload_idx" ON "_posts_v" USING btree ("version_cover_upload_id");
  CREATE INDEX "_posts_v_version_meta_version_meta_image_idx" ON "_posts_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v" USING btree ("version_slug");
  CREATE INDEX "_posts_v_version_version_published_at_idx" ON "_posts_v" USING btree ("version_published_at");
  CREATE INDEX "_posts_v_version_version_category_idx" ON "_posts_v" USING btree ("version_category_id");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
  CREATE INDEX "_posts_v_autosave_idx" ON "_posts_v" USING btree ("autosave");
  CREATE INDEX "_posts_v_rels_order_idx" ON "_posts_v_rels" USING btree ("order");
  CREATE INDEX "_posts_v_rels_parent_idx" ON "_posts_v_rels" USING btree ("parent_id");
  CREATE INDEX "_posts_v_rels_path_idx" ON "_posts_v_rels" USING btree ("path");
  CREATE INDEX "_posts_v_rels_posts_id_idx" ON "_posts_v_rels" USING btree ("posts_id");
  CREATE INDEX "press_cover_cover_upload_idx" ON "press" USING btree ("cover_upload_id");
  CREATE INDEX "press_meta_meta_image_idx" ON "press" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "press_slug_idx" ON "press" USING btree ("slug");
  CREATE INDEX "press_published_at_idx" ON "press" USING btree ("published_at");
  CREATE INDEX "press_updated_at_idx" ON "press" USING btree ("updated_at");
  CREATE INDEX "press_created_at_idx" ON "press" USING btree ("created_at");
  CREATE INDEX "press__status_idx" ON "press" USING btree ("_status");
  CREATE INDEX "_press_v_parent_idx" ON "_press_v" USING btree ("parent_id");
  CREATE INDEX "_press_v_version_cover_version_cover_upload_idx" ON "_press_v" USING btree ("version_cover_upload_id");
  CREATE INDEX "_press_v_version_meta_version_meta_image_idx" ON "_press_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_press_v_version_version_slug_idx" ON "_press_v" USING btree ("version_slug");
  CREATE INDEX "_press_v_version_version_published_at_idx" ON "_press_v" USING btree ("version_published_at");
  CREATE INDEX "_press_v_version_version_updated_at_idx" ON "_press_v" USING btree ("version_updated_at");
  CREATE INDEX "_press_v_version_version_created_at_idx" ON "_press_v" USING btree ("version_created_at");
  CREATE INDEX "_press_v_version_version__status_idx" ON "_press_v" USING btree ("version__status");
  CREATE INDEX "_press_v_created_at_idx" ON "_press_v" USING btree ("created_at");
  CREATE INDEX "_press_v_updated_at_idx" ON "_press_v" USING btree ("updated_at");
  CREATE INDEX "_press_v_latest_idx" ON "_press_v" USING btree ("latest");
  CREATE INDEX "_press_v_autosave_idx" ON "_press_v" USING btree ("autosave");
  CREATE INDEX "projects_facts_order_idx" ON "projects_facts" USING btree ("_order");
  CREATE INDEX "projects_facts_parent_id_idx" ON "projects_facts" USING btree ("_parent_id");
  CREATE INDEX "projects_did_steps_order_idx" ON "projects_did_steps" USING btree ("_order");
  CREATE INDEX "projects_did_steps_parent_id_idx" ON "projects_did_steps" USING btree ("_parent_id");
  CREATE INDEX "projects_did_steps_image_image_upload_idx" ON "projects_did_steps" USING btree ("image_upload_id");
  CREATE INDEX "projects_changed_results_order_idx" ON "projects_changed_results" USING btree ("_order");
  CREATE INDEX "projects_changed_results_parent_id_idx" ON "projects_changed_results" USING btree ("_parent_id");
  CREATE INDEX "projects_changed_results_image_image_upload_idx" ON "projects_changed_results" USING btree ("image_upload_id");
  CREATE INDEX "projects__order_idx" ON "projects" USING btree ("_order");
  CREATE INDEX "projects_cover_cover_upload_idx" ON "projects" USING btree ("cover_upload_id");
  CREATE INDEX "projects_compare_before_image_compare_before_image_uploa_idx" ON "projects" USING btree ("compare_before_image_upload_id");
  CREATE INDEX "projects_compare_after_image_compare_after_image_upload_idx" ON "projects" USING btree ("compare_after_image_upload_id");
  CREATE INDEX "projects_meta_meta_image_idx" ON "projects" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "projects_slug_idx" ON "projects" USING btree ("slug");
  CREATE INDEX "projects_type_idx" ON "projects" USING btree ("type_id");
  CREATE INDEX "projects_updated_at_idx" ON "projects" USING btree ("updated_at");
  CREATE INDEX "projects_created_at_idx" ON "projects" USING btree ("created_at");
  CREATE INDEX "projects__status_idx" ON "projects" USING btree ("_status");
  CREATE INDEX "_projects_v_version_facts_order_idx" ON "_projects_v_version_facts" USING btree ("_order");
  CREATE INDEX "_projects_v_version_facts_parent_id_idx" ON "_projects_v_version_facts" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_did_steps_order_idx" ON "_projects_v_version_did_steps" USING btree ("_order");
  CREATE INDEX "_projects_v_version_did_steps_parent_id_idx" ON "_projects_v_version_did_steps" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_did_steps_image_image_upload_idx" ON "_projects_v_version_did_steps" USING btree ("image_upload_id");
  CREATE INDEX "_projects_v_version_changed_results_order_idx" ON "_projects_v_version_changed_results" USING btree ("_order");
  CREATE INDEX "_projects_v_version_changed_results_parent_id_idx" ON "_projects_v_version_changed_results" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_changed_results_image_image_upload_idx" ON "_projects_v_version_changed_results" USING btree ("image_upload_id");
  CREATE INDEX "_projects_v_parent_idx" ON "_projects_v" USING btree ("parent_id");
  CREATE INDEX "_projects_v_version_version__order_idx" ON "_projects_v" USING btree ("version__order");
  CREATE INDEX "_projects_v_version_cover_version_cover_upload_idx" ON "_projects_v" USING btree ("version_cover_upload_id");
  CREATE INDEX "_projects_v_version_compare_before_image_version_compare_idx" ON "_projects_v" USING btree ("version_compare_before_image_upload_id");
  CREATE INDEX "_projects_v_version_compare_after_image_version_compare__idx" ON "_projects_v" USING btree ("version_compare_after_image_upload_id");
  CREATE INDEX "_projects_v_version_meta_version_meta_image_idx" ON "_projects_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_projects_v_version_version_slug_idx" ON "_projects_v" USING btree ("version_slug");
  CREATE INDEX "_projects_v_version_version_type_idx" ON "_projects_v" USING btree ("version_type_id");
  CREATE INDEX "_projects_v_version_version_updated_at_idx" ON "_projects_v" USING btree ("version_updated_at");
  CREATE INDEX "_projects_v_version_version_created_at_idx" ON "_projects_v" USING btree ("version_created_at");
  CREATE INDEX "_projects_v_version_version__status_idx" ON "_projects_v" USING btree ("version__status");
  CREATE INDEX "_projects_v_created_at_idx" ON "_projects_v" USING btree ("created_at");
  CREATE INDEX "_projects_v_updated_at_idx" ON "_projects_v" USING btree ("updated_at");
  CREATE INDEX "_projects_v_latest_idx" ON "_projects_v" USING btree ("latest");
  CREATE INDEX "_projects_v_autosave_idx" ON "_projects_v" USING btree ("autosave");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_small_sizes_small_filename_idx" ON "media" USING btree ("sizes_small_filename");
  CREATE INDEX "media_sizes_medium_sizes_medium_filename_idx" ON "media" USING btree ("sizes_medium_filename");
  CREATE INDEX "media_sizes_large_sizes_large_filename_idx" ON "media" USING btree ("sizes_large_filename");
  CREATE INDEX "media_sizes_share_sizes_share_filename_idx" ON "media" USING btree ("sizes_share_filename");
  CREATE INDEX "categories__order_idx" ON "categories" USING btree ("_order");
  CREATE UNIQUE INDEX "categories_slug_idx" ON "categories" USING btree ("slug");
  CREATE INDEX "categories_meta_meta_image_idx" ON "categories" USING btree ("meta_image_id");
  CREATE INDEX "categories_updated_at_idx" ON "categories" USING btree ("updated_at");
  CREATE INDEX "categories_created_at_idx" ON "categories" USING btree ("created_at");
  CREATE INDEX "work_types__order_idx" ON "work_types" USING btree ("_order");
  CREATE UNIQUE INDEX "work_types_slug_idx" ON "work_types" USING btree ("slug");
  CREATE INDEX "work_types_updated_at_idx" ON "work_types" USING btree ("updated_at");
  CREATE INDEX "work_types_created_at_idx" ON "work_types" USING btree ("created_at");
  CREATE INDEX "pages_meta_meta_image_idx" ON "pages" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_meta_version_meta_image_idx" ON "_pages_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");
  CREATE INDEX "enquiries_status_idx" ON "enquiries" USING btree ("status");
  CREATE INDEX "enquiries_sender_idx" ON "enquiries" USING btree ("sender");
  CREATE INDEX "enquiries_updated_at_idx" ON "enquiries" USING btree ("updated_at");
  CREATE INDEX "enquiries_created_at_idx" ON "enquiries" USING btree ("created_at");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "redirects_from_idx" ON "redirects" USING btree ("from");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE INDEX "redirects_rels_order_idx" ON "redirects_rels" USING btree ("order");
  CREATE INDEX "redirects_rels_parent_idx" ON "redirects_rels" USING btree ("parent_id");
  CREATE INDEX "redirects_rels_path_idx" ON "redirects_rels" USING btree ("path");
  CREATE INDEX "redirects_rels_posts_id_idx" ON "redirects_rels" USING btree ("posts_id");
  CREATE INDEX "redirects_rels_projects_id_idx" ON "redirects_rels" USING btree ("projects_id");
  CREATE INDEX "redirects_rels_press_id_idx" ON "redirects_rels" USING btree ("press_id");
  CREATE INDEX "redirects_rels_pages_id_idx" ON "redirects_rels" USING btree ("pages_id");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_press_id_idx" ON "payload_locked_documents_rels" USING btree ("press_id");
  CREATE INDEX "payload_locked_documents_rels_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("projects_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("categories_id");
  CREATE INDEX "payload_locked_documents_rels_work_types_id_idx" ON "payload_locked_documents_rels" USING btree ("work_types_id");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_enquiries_id_idx" ON "payload_locked_documents_rels" USING btree ("enquiries_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "home_results_order_idx" ON "home_results" USING btree ("_order");
  CREATE INDEX "home_results_parent_id_idx" ON "home_results" USING btree ("_parent_id");
  CREATE INDEX "home_results_image_image_upload_idx" ON "home_results" USING btree ("image_upload_id");
  CREATE INDEX "home_signs_order_idx" ON "home_signs" USING btree ("_order");
  CREATE INDEX "home_signs_parent_id_idx" ON "home_signs" USING btree ("_parent_id");
  CREATE INDEX "home_feature_image_feature_image_upload_idx" ON "home" USING btree ("feature_image_upload_id");
  CREATE INDEX "home_meta_meta_image_idx" ON "home" USING btree ("meta_image_id");
  CREATE INDEX "home__status_idx" ON "home" USING btree ("_status");
  CREATE INDEX "home_rels_order_idx" ON "home_rels" USING btree ("order");
  CREATE INDEX "home_rels_parent_idx" ON "home_rels" USING btree ("parent_id");
  CREATE INDEX "home_rels_path_idx" ON "home_rels" USING btree ("path");
  CREATE INDEX "home_rels_posts_id_idx" ON "home_rels" USING btree ("posts_id");
  CREATE INDEX "_home_v_version_results_order_idx" ON "_home_v_version_results" USING btree ("_order");
  CREATE INDEX "_home_v_version_results_parent_id_idx" ON "_home_v_version_results" USING btree ("_parent_id");
  CREATE INDEX "_home_v_version_results_image_image_upload_idx" ON "_home_v_version_results" USING btree ("image_upload_id");
  CREATE INDEX "_home_v_version_signs_order_idx" ON "_home_v_version_signs" USING btree ("_order");
  CREATE INDEX "_home_v_version_signs_parent_id_idx" ON "_home_v_version_signs" USING btree ("_parent_id");
  CREATE INDEX "_home_v_version_feature_image_version_feature_image_uplo_idx" ON "_home_v" USING btree ("version_feature_image_upload_id");
  CREATE INDEX "_home_v_version_meta_version_meta_image_idx" ON "_home_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_home_v_version_version__status_idx" ON "_home_v" USING btree ("version__status");
  CREATE INDEX "_home_v_created_at_idx" ON "_home_v" USING btree ("created_at");
  CREATE INDEX "_home_v_updated_at_idx" ON "_home_v" USING btree ("updated_at");
  CREATE INDEX "_home_v_latest_idx" ON "_home_v" USING btree ("latest");
  CREATE INDEX "_home_v_autosave_idx" ON "_home_v" USING btree ("autosave");
  CREATE INDEX "_home_v_rels_order_idx" ON "_home_v_rels" USING btree ("order");
  CREATE INDEX "_home_v_rels_parent_idx" ON "_home_v_rels" USING btree ("parent_id");
  CREATE INDEX "_home_v_rels_path_idx" ON "_home_v_rels" USING btree ("path");
  CREATE INDEX "_home_v_rels_posts_id_idx" ON "_home_v_rels" USING btree ("posts_id");
  CREATE INDEX "about_beliefs_order_idx" ON "about_beliefs" USING btree ("_order");
  CREATE INDEX "about_beliefs_parent_id_idx" ON "about_beliefs" USING btree ("_parent_id");
  CREATE INDEX "about_road_order_idx" ON "about_road" USING btree ("_order");
  CREATE INDEX "about_road_parent_id_idx" ON "about_road" USING btree ("_parent_id");
  CREATE INDEX "about_image_image_upload_idx" ON "about" USING btree ("image_upload_id");
  CREATE INDEX "about_meta_meta_image_idx" ON "about" USING btree ("meta_image_id");
  CREATE INDEX "about__status_idx" ON "about" USING btree ("_status");
  CREATE INDEX "_about_v_version_beliefs_order_idx" ON "_about_v_version_beliefs" USING btree ("_order");
  CREATE INDEX "_about_v_version_beliefs_parent_id_idx" ON "_about_v_version_beliefs" USING btree ("_parent_id");
  CREATE INDEX "_about_v_version_road_order_idx" ON "_about_v_version_road" USING btree ("_order");
  CREATE INDEX "_about_v_version_road_parent_id_idx" ON "_about_v_version_road" USING btree ("_parent_id");
  CREATE INDEX "_about_v_version_image_version_image_upload_idx" ON "_about_v" USING btree ("version_image_upload_id");
  CREATE INDEX "_about_v_version_meta_version_meta_image_idx" ON "_about_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_about_v_version_version__status_idx" ON "_about_v" USING btree ("version__status");
  CREATE INDEX "_about_v_created_at_idx" ON "_about_v" USING btree ("created_at");
  CREATE INDEX "_about_v_updated_at_idx" ON "_about_v" USING btree ("updated_at");
  CREATE INDEX "_about_v_latest_idx" ON "_about_v" USING btree ("latest");
  CREATE INDEX "_about_v_autosave_idx" ON "_about_v" USING btree ("autosave");
  CREATE INDEX "capabilities_offers_items_order_idx" ON "capabilities_offers_items" USING btree ("_order");
  CREATE INDEX "capabilities_offers_items_parent_id_idx" ON "capabilities_offers_items" USING btree ("_parent_id");
  CREATE INDEX "capabilities_offers_order_idx" ON "capabilities_offers" USING btree ("_order");
  CREATE INDEX "capabilities_offers_parent_id_idx" ON "capabilities_offers" USING btree ("_parent_id");
  CREATE INDEX "capabilities_offers_image_image_upload_idx" ON "capabilities_offers" USING btree ("image_upload_id");
  CREATE INDEX "capabilities_steps_order_idx" ON "capabilities_steps" USING btree ("_order");
  CREATE INDEX "capabilities_steps_parent_id_idx" ON "capabilities_steps" USING btree ("_parent_id");
  CREATE INDEX "capabilities_no_order_idx" ON "capabilities_no" USING btree ("_order");
  CREATE INDEX "capabilities_no_parent_id_idx" ON "capabilities_no" USING btree ("_parent_id");
  CREATE INDEX "capabilities_image_image_upload_idx" ON "capabilities" USING btree ("image_upload_id");
  CREATE INDEX "capabilities_meta_meta_image_idx" ON "capabilities" USING btree ("meta_image_id");
  CREATE INDEX "capabilities__status_idx" ON "capabilities" USING btree ("_status");
  CREATE INDEX "_capabilities_v_version_offers_items_order_idx" ON "_capabilities_v_version_offers_items" USING btree ("_order");
  CREATE INDEX "_capabilities_v_version_offers_items_parent_id_idx" ON "_capabilities_v_version_offers_items" USING btree ("_parent_id");
  CREATE INDEX "_capabilities_v_version_offers_order_idx" ON "_capabilities_v_version_offers" USING btree ("_order");
  CREATE INDEX "_capabilities_v_version_offers_parent_id_idx" ON "_capabilities_v_version_offers" USING btree ("_parent_id");
  CREATE INDEX "_capabilities_v_version_offers_image_image_upload_idx" ON "_capabilities_v_version_offers" USING btree ("image_upload_id");
  CREATE INDEX "_capabilities_v_version_steps_order_idx" ON "_capabilities_v_version_steps" USING btree ("_order");
  CREATE INDEX "_capabilities_v_version_steps_parent_id_idx" ON "_capabilities_v_version_steps" USING btree ("_parent_id");
  CREATE INDEX "_capabilities_v_version_no_order_idx" ON "_capabilities_v_version_no" USING btree ("_order");
  CREATE INDEX "_capabilities_v_version_no_parent_id_idx" ON "_capabilities_v_version_no" USING btree ("_parent_id");
  CREATE INDEX "_capabilities_v_version_image_version_image_upload_idx" ON "_capabilities_v" USING btree ("version_image_upload_id");
  CREATE INDEX "_capabilities_v_version_meta_version_meta_image_idx" ON "_capabilities_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_capabilities_v_version_version__status_idx" ON "_capabilities_v" USING btree ("version__status");
  CREATE INDEX "_capabilities_v_created_at_idx" ON "_capabilities_v" USING btree ("created_at");
  CREATE INDEX "_capabilities_v_updated_at_idx" ON "_capabilities_v" USING btree ("updated_at");
  CREATE INDEX "_capabilities_v_latest_idx" ON "_capabilities_v" USING btree ("latest");
  CREATE INDEX "_capabilities_v_autosave_idx" ON "_capabilities_v" USING btree ("autosave");
  CREATE INDEX "work_page_image_image_upload_idx" ON "work_page" USING btree ("image_upload_id");
  CREATE INDEX "work_page_meta_meta_image_idx" ON "work_page" USING btree ("meta_image_id");
  CREATE INDEX "work_page__status_idx" ON "work_page" USING btree ("_status");
  CREATE INDEX "_work_page_v_version_image_version_image_upload_idx" ON "_work_page_v" USING btree ("version_image_upload_id");
  CREATE INDEX "_work_page_v_version_meta_version_meta_image_idx" ON "_work_page_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_work_page_v_version_version__status_idx" ON "_work_page_v" USING btree ("version__status");
  CREATE INDEX "_work_page_v_created_at_idx" ON "_work_page_v" USING btree ("created_at");
  CREATE INDEX "_work_page_v_updated_at_idx" ON "_work_page_v" USING btree ("updated_at");
  CREATE INDEX "_work_page_v_latest_idx" ON "_work_page_v" USING btree ("latest");
  CREATE INDEX "_work_page_v_autosave_idx" ON "_work_page_v" USING btree ("autosave");
  CREATE INDEX "blog_page_image_image_upload_idx" ON "blog_page" USING btree ("image_upload_id");
  CREATE INDEX "blog_page_meta_meta_image_idx" ON "blog_page" USING btree ("meta_image_id");
  CREATE INDEX "blog_page__status_idx" ON "blog_page" USING btree ("_status");
  CREATE INDEX "_blog_page_v_version_image_version_image_upload_idx" ON "_blog_page_v" USING btree ("version_image_upload_id");
  CREATE INDEX "_blog_page_v_version_meta_version_meta_image_idx" ON "_blog_page_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_blog_page_v_version_version__status_idx" ON "_blog_page_v" USING btree ("version__status");
  CREATE INDEX "_blog_page_v_created_at_idx" ON "_blog_page_v" USING btree ("created_at");
  CREATE INDEX "_blog_page_v_updated_at_idx" ON "_blog_page_v" USING btree ("updated_at");
  CREATE INDEX "_blog_page_v_latest_idx" ON "_blog_page_v" USING btree ("latest");
  CREATE INDEX "_blog_page_v_autosave_idx" ON "_blog_page_v" USING btree ("autosave");
  CREATE INDEX "media_page_stage_topics_order_idx" ON "media_page_stage_topics" USING btree ("_order");
  CREATE INDEX "media_page_stage_topics_parent_id_idx" ON "media_page_stage_topics" USING btree ("_parent_id");
  CREATE INDEX "media_page_image_image_upload_idx" ON "media_page" USING btree ("image_upload_id");
  CREATE INDEX "media_page_meta_meta_image_idx" ON "media_page" USING btree ("meta_image_id");
  CREATE INDEX "media_page__status_idx" ON "media_page" USING btree ("_status");
  CREATE INDEX "_media_page_v_version_stage_topics_order_idx" ON "_media_page_v_version_stage_topics" USING btree ("_order");
  CREATE INDEX "_media_page_v_version_stage_topics_parent_id_idx" ON "_media_page_v_version_stage_topics" USING btree ("_parent_id");
  CREATE INDEX "_media_page_v_version_image_version_image_upload_idx" ON "_media_page_v" USING btree ("version_image_upload_id");
  CREATE INDEX "_media_page_v_version_meta_version_meta_image_idx" ON "_media_page_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_media_page_v_version_version__status_idx" ON "_media_page_v" USING btree ("version__status");
  CREATE INDEX "_media_page_v_created_at_idx" ON "_media_page_v" USING btree ("created_at");
  CREATE INDEX "_media_page_v_updated_at_idx" ON "_media_page_v" USING btree ("updated_at");
  CREATE INDEX "_media_page_v_latest_idx" ON "_media_page_v" USING btree ("latest");
  CREATE INDEX "_media_page_v_autosave_idx" ON "_media_page_v" USING btree ("autosave");
  CREATE INDEX "lab_page_items_order_idx" ON "lab_page_items" USING btree ("_order");
  CREATE INDEX "lab_page_items_parent_id_idx" ON "lab_page_items" USING btree ("_parent_id");
  CREATE INDEX "lab_page_items_image_image_upload_idx" ON "lab_page_items" USING btree ("image_upload_id");
  CREATE INDEX "lab_page_meta_meta_image_idx" ON "lab_page" USING btree ("meta_image_id");
  CREATE INDEX "lab_page__status_idx" ON "lab_page" USING btree ("_status");
  CREATE INDEX "_lab_page_v_version_items_order_idx" ON "_lab_page_v_version_items" USING btree ("_order");
  CREATE INDEX "_lab_page_v_version_items_parent_id_idx" ON "_lab_page_v_version_items" USING btree ("_parent_id");
  CREATE INDEX "_lab_page_v_version_items_image_image_upload_idx" ON "_lab_page_v_version_items" USING btree ("image_upload_id");
  CREATE INDEX "_lab_page_v_version_meta_version_meta_image_idx" ON "_lab_page_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_lab_page_v_version_version__status_idx" ON "_lab_page_v" USING btree ("version__status");
  CREATE INDEX "_lab_page_v_created_at_idx" ON "_lab_page_v" USING btree ("created_at");
  CREATE INDEX "_lab_page_v_updated_at_idx" ON "_lab_page_v" USING btree ("updated_at");
  CREATE INDEX "_lab_page_v_latest_idx" ON "_lab_page_v" USING btree ("latest");
  CREATE INDEX "_lab_page_v_autosave_idx" ON "_lab_page_v" USING btree ("autosave");
  CREATE INDEX "contact_page_steps_order_idx" ON "contact_page_steps" USING btree ("_order");
  CREATE INDEX "contact_page_steps_parent_id_idx" ON "contact_page_steps" USING btree ("_parent_id");
  CREATE INDEX "contact_page_meta_meta_image_idx" ON "contact_page" USING btree ("meta_image_id");
  CREATE INDEX "contact_page__status_idx" ON "contact_page" USING btree ("_status");
  CREATE INDEX "_contact_page_v_version_steps_order_idx" ON "_contact_page_v_version_steps" USING btree ("_order");
  CREATE INDEX "_contact_page_v_version_steps_parent_id_idx" ON "_contact_page_v_version_steps" USING btree ("_parent_id");
  CREATE INDEX "_contact_page_v_version_meta_version_meta_image_idx" ON "_contact_page_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_contact_page_v_version_version__status_idx" ON "_contact_page_v" USING btree ("version__status");
  CREATE INDEX "_contact_page_v_created_at_idx" ON "_contact_page_v" USING btree ("created_at");
  CREATE INDEX "_contact_page_v_updated_at_idx" ON "_contact_page_v" USING btree ("updated_at");
  CREATE INDEX "_contact_page_v_latest_idx" ON "_contact_page_v" USING btree ("latest");
  CREATE INDEX "_contact_page_v_autosave_idx" ON "_contact_page_v" USING btree ("autosave");
  CREATE INDEX "not_found_page_image_image_upload_idx" ON "not_found_page" USING btree ("image_upload_id");
  CREATE INDEX "not_found_page__status_idx" ON "not_found_page" USING btree ("_status");
  CREATE INDEX "_not_found_page_v_version_image_version_image_upload_idx" ON "_not_found_page_v" USING btree ("version_image_upload_id");
  CREATE INDEX "_not_found_page_v_version_version__status_idx" ON "_not_found_page_v" USING btree ("version__status");
  CREATE INDEX "_not_found_page_v_created_at_idx" ON "_not_found_page_v" USING btree ("created_at");
  CREATE INDEX "_not_found_page_v_updated_at_idx" ON "_not_found_page_v" USING btree ("updated_at");
  CREATE INDEX "_not_found_page_v_latest_idx" ON "_not_found_page_v" USING btree ("latest");
  CREATE INDEX "_not_found_page_v_autosave_idx" ON "_not_found_page_v" USING btree ("autosave");
  CREATE INDEX "form_settings_texts_order_parent" ON "form_settings_texts" USING btree ("order","parent_id");
  CREATE INDEX "_form_settings_v_created_at_idx" ON "_form_settings_v" USING btree ("created_at");
  CREATE INDEX "_form_settings_v_updated_at_idx" ON "_form_settings_v" USING btree ("updated_at");
  CREATE INDEX "_form_settings_v_texts_order_parent" ON "_form_settings_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "site_socials_order_idx" ON "site_socials" USING btree ("_order");
  CREATE INDEX "site_socials_parent_id_idx" ON "site_socials" USING btree ("_parent_id");
  CREATE INDEX "site_share_image_idx" ON "site" USING btree ("share_image_id");
  CREATE INDEX "site_texts_order_parent" ON "site_texts" USING btree ("order","parent_id");
  CREATE INDEX "_site_v_version_socials_order_idx" ON "_site_v_version_socials" USING btree ("_order");
  CREATE INDEX "_site_v_version_socials_parent_id_idx" ON "_site_v_version_socials" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_version_share_image_idx" ON "_site_v" USING btree ("version_share_image_id");
  CREATE INDEX "_site_v_created_at_idx" ON "_site_v" USING btree ("created_at");
  CREATE INDEX "_site_v_updated_at_idx" ON "_site_v" USING btree ("updated_at");
  CREATE INDEX "_site_v_texts_order_parent" ON "_site_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "navigation_main_order_idx" ON "navigation_main" USING btree ("_order");
  CREATE INDEX "navigation_main_parent_id_idx" ON "navigation_main" USING btree ("_parent_id");
  CREATE INDEX "navigation_extra_order_idx" ON "navigation_extra" USING btree ("_order");
  CREATE INDEX "navigation_extra_parent_id_idx" ON "navigation_extra" USING btree ("_parent_id");
  CREATE INDEX "navigation_footer_first_order_idx" ON "navigation_footer_first" USING btree ("_order");
  CREATE INDEX "navigation_footer_first_parent_id_idx" ON "navigation_footer_first" USING btree ("_parent_id");
  CREATE INDEX "navigation_footer_last_order_idx" ON "navigation_footer_last" USING btree ("_order");
  CREATE INDEX "navigation_footer_last_parent_id_idx" ON "navigation_footer_last" USING btree ("_parent_id");
  CREATE INDEX "_navigation_v_version_main_order_idx" ON "_navigation_v_version_main" USING btree ("_order");
  CREATE INDEX "_navigation_v_version_main_parent_id_idx" ON "_navigation_v_version_main" USING btree ("_parent_id");
  CREATE INDEX "_navigation_v_version_extra_order_idx" ON "_navigation_v_version_extra" USING btree ("_order");
  CREATE INDEX "_navigation_v_version_extra_parent_id_idx" ON "_navigation_v_version_extra" USING btree ("_parent_id");
  CREATE INDEX "_navigation_v_version_footer_first_order_idx" ON "_navigation_v_version_footer_first" USING btree ("_order");
  CREATE INDEX "_navigation_v_version_footer_first_parent_id_idx" ON "_navigation_v_version_footer_first" USING btree ("_parent_id");
  CREATE INDEX "_navigation_v_version_footer_last_order_idx" ON "_navigation_v_version_footer_last" USING btree ("_order");
  CREATE INDEX "_navigation_v_version_footer_last_parent_id_idx" ON "_navigation_v_version_footer_last" USING btree ("_parent_id");
  CREATE INDEX "_navigation_v_created_at_idx" ON "_navigation_v" USING btree ("created_at");
  CREATE INDEX "_navigation_v_updated_at_idx" ON "_navigation_v" USING btree ("updated_at");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "posts" CASCADE;
  DROP TABLE "posts_rels" CASCADE;
  DROP TABLE "_posts_v" CASCADE;
  DROP TABLE "_posts_v_rels" CASCADE;
  DROP TABLE "press" CASCADE;
  DROP TABLE "_press_v" CASCADE;
  DROP TABLE "projects_facts" CASCADE;
  DROP TABLE "projects_did_steps" CASCADE;
  DROP TABLE "projects_changed_results" CASCADE;
  DROP TABLE "projects" CASCADE;
  DROP TABLE "_projects_v_version_facts" CASCADE;
  DROP TABLE "_projects_v_version_did_steps" CASCADE;
  DROP TABLE "_projects_v_version_changed_results" CASCADE;
  DROP TABLE "_projects_v" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "categories" CASCADE;
  DROP TABLE "work_types" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "enquiries" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "redirects_rels" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "home_results" CASCADE;
  DROP TABLE "home_signs" CASCADE;
  DROP TABLE "home" CASCADE;
  DROP TABLE "home_rels" CASCADE;
  DROP TABLE "_home_v_version_results" CASCADE;
  DROP TABLE "_home_v_version_signs" CASCADE;
  DROP TABLE "_home_v" CASCADE;
  DROP TABLE "_home_v_rels" CASCADE;
  DROP TABLE "about_beliefs" CASCADE;
  DROP TABLE "about_road" CASCADE;
  DROP TABLE "about" CASCADE;
  DROP TABLE "_about_v_version_beliefs" CASCADE;
  DROP TABLE "_about_v_version_road" CASCADE;
  DROP TABLE "_about_v" CASCADE;
  DROP TABLE "capabilities_offers_items" CASCADE;
  DROP TABLE "capabilities_offers" CASCADE;
  DROP TABLE "capabilities_steps" CASCADE;
  DROP TABLE "capabilities_no" CASCADE;
  DROP TABLE "capabilities" CASCADE;
  DROP TABLE "_capabilities_v_version_offers_items" CASCADE;
  DROP TABLE "_capabilities_v_version_offers" CASCADE;
  DROP TABLE "_capabilities_v_version_steps" CASCADE;
  DROP TABLE "_capabilities_v_version_no" CASCADE;
  DROP TABLE "_capabilities_v" CASCADE;
  DROP TABLE "work_page" CASCADE;
  DROP TABLE "_work_page_v" CASCADE;
  DROP TABLE "blog_page" CASCADE;
  DROP TABLE "_blog_page_v" CASCADE;
  DROP TABLE "media_page_stage_topics" CASCADE;
  DROP TABLE "media_page" CASCADE;
  DROP TABLE "_media_page_v_version_stage_topics" CASCADE;
  DROP TABLE "_media_page_v" CASCADE;
  DROP TABLE "lab_page_items" CASCADE;
  DROP TABLE "lab_page" CASCADE;
  DROP TABLE "_lab_page_v_version_items" CASCADE;
  DROP TABLE "_lab_page_v" CASCADE;
  DROP TABLE "contact_page_steps" CASCADE;
  DROP TABLE "contact_page" CASCADE;
  DROP TABLE "_contact_page_v_version_steps" CASCADE;
  DROP TABLE "_contact_page_v" CASCADE;
  DROP TABLE "not_found_page" CASCADE;
  DROP TABLE "_not_found_page_v" CASCADE;
  DROP TABLE "form_settings" CASCADE;
  DROP TABLE "form_settings_texts" CASCADE;
  DROP TABLE "_form_settings_v" CASCADE;
  DROP TABLE "_form_settings_v_texts" CASCADE;
  DROP TABLE "site_socials" CASCADE;
  DROP TABLE "site" CASCADE;
  DROP TABLE "site_texts" CASCADE;
  DROP TABLE "_site_v_version_socials" CASCADE;
  DROP TABLE "_site_v" CASCADE;
  DROP TABLE "_site_v_texts" CASCADE;
  DROP TABLE "navigation_main" CASCADE;
  DROP TABLE "navigation_extra" CASCADE;
  DROP TABLE "navigation_footer_first" CASCADE;
  DROP TABLE "navigation_footer_last" CASCADE;
  DROP TABLE "navigation" CASCADE;
  DROP TABLE "_navigation_v_version_main" CASCADE;
  DROP TABLE "_navigation_v_version_extra" CASCADE;
  DROP TABLE "_navigation_v_version_footer_first" CASCADE;
  DROP TABLE "_navigation_v_version_footer_last" CASCADE;
  DROP TABLE "_navigation_v" CASCADE;
  DROP TYPE "public"."art_choice";
  DROP TYPE "public"."enum_posts_status";
  DROP TYPE "public"."enum__posts_v_version_status";
  DROP TYPE "public"."enum_press_kind";
  DROP TYPE "public"."enum_press_opens";
  DROP TYPE "public"."enum_press_status";
  DROP TYPE "public"."enum__press_v_version_kind";
  DROP TYPE "public"."enum__press_v_version_opens";
  DROP TYPE "public"."enum__press_v_version_status";
  DROP TYPE "public"."enum_projects_status";
  DROP TYPE "public"."enum__projects_v_version_status";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_enquiries_status";
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_redirects_to_type";
  DROP TYPE "public"."enum_redirects_type";
  DROP TYPE "public"."sign_colour";
  DROP TYPE "public"."enum_home_status";
  DROP TYPE "public"."enum__home_v_version_status";
  DROP TYPE "public"."enum_about_status";
  DROP TYPE "public"."enum__about_v_version_status";
  DROP TYPE "public"."enum_capabilities_status";
  DROP TYPE "public"."enum__capabilities_v_version_status";
  DROP TYPE "public"."enum_work_page_status";
  DROP TYPE "public"."enum__work_page_v_version_status";
  DROP TYPE "public"."enum_blog_page_status";
  DROP TYPE "public"."enum__blog_page_v_version_status";
  DROP TYPE "public"."enum_media_page_status";
  DROP TYPE "public"."enum__media_page_v_version_status";
  DROP TYPE "public"."enum_lab_page_status";
  DROP TYPE "public"."enum__lab_page_v_version_status";
  DROP TYPE "public"."enum_contact_page_status";
  DROP TYPE "public"."enum__contact_page_v_version_status";
  DROP TYPE "public"."enum_not_found_page_status";
  DROP TYPE "public"."enum__not_found_page_v_version_status";`)
}
