import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_nieuws_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__nieuws_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_agenda_niet_in_maanden" AS ENUM('1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12');
  CREATE TYPE "public"."enum_agenda_soort" AS ENUM('eenmalig', 'maandelijks');
  CREATE TYPE "public"."enum_agenda_hoeveelste" AS ENUM('1', '2', '3', '4', 'laatste');
  CREATE TYPE "public"."enum_agenda_weekdag" AS ENUM('maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag', 'zondag');
  CREATE TYPE "public"."enum_agenda_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__agenda_v_version_niet_in_maanden" AS ENUM('1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12');
  CREATE TYPE "public"."enum__agenda_v_version_soort" AS ENUM('eenmalig', 'maandelijks');
  CREATE TYPE "public"."enum__agenda_v_version_hoeveelste" AS ENUM('1', '2', '3', '4', 'laatste');
  CREATE TYPE "public"."enum__agenda_v_version_weekdag" AS ENUM('maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag', 'zondag');
  CREATE TYPE "public"."enum__agenda_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_vacatures_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__vacatures_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_paginas_blocks_foto_tekst_kant" AS ENUM('links', 'rechts');
  CREATE TYPE "public"."enum_paginas_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__paginas_v_blocks_foto_tekst_kant" AS ENUM('links', 'rechts');
  CREATE TYPE "public"."enum__paginas_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_nieuwsbrieven_status" AS ENUM('concept', 'bezig', 'verzonden');
  CREATE TYPE "public"."enum_abonnees_status" AS ENUM('wacht', 'actief', 'uitgeschreven', 'onbereikbaar');
  CREATE TYPE "public"."enum_verzendingen_status" AS ENUM('klaar', 'verzonden', 'mislukt', 'overgeslagen');
  CREATE TYPE "public"."enum_gebruikers_rol" AS ENUM('beheerder', 'eigenaar', 'medewerker');
  CREATE TYPE "public"."enum_kaart_lunch_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__kaart_lunch_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_kaart_diner_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__kaart_diner_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_kaart_dranken_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__kaart_dranken_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_startpagina_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__startpagina_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_verhaal_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__verhaal_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_vragen_lijst_op" AS ENUM('start', 'lunch', 'diner', 'dranken', 'verhaal', 'reserveren', 'contact');
  CREATE TYPE "public"."enum_vragen_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__vragen_v_version_lijst_op" AS ENUM('start', 'lunch', 'diner', 'dranken', 'verhaal', 'reserveren', 'contact');
  CREATE TYPE "public"."enum__vragen_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_vacatures_pagina_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__vacatures_pagina_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_openingstijden_dagen_dag" AS ENUM('maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag', 'zondag');
  CREATE TYPE "public"."enum__openingstijden_v_version_dagen_dag" AS ENUM('maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag', 'zondag');
  CREATE TYPE "public"."enum_instellingen_logo" AS ENUM('1', '2', '3');
  CREATE TYPE "public"."enum__instellingen_v_version_logo" AS ENUM('1', '2', '3');
  CREATE TABLE "nieuws" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"samenvatting" varchar,
  	"inhoud" jsonb,
  	"foto_id" integer,
  	"datum" timestamp(3) with time zone,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_nieuws_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_nieuws_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_titel" varchar,
  	"version_samenvatting" varchar,
  	"version_inhoud" jsonb,
  	"version_foto_id" integer,
  	"version_datum" timestamp(3) with time zone,
  	"version_slug" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__nieuws_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "agenda_niet_in_maanden" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_agenda_niet_in_maanden",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "agenda" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"soort" "enum_agenda_soort" DEFAULT 'eenmalig',
  	"datum" timestamp(3) with time zone,
  	"hoeveelste" "enum_agenda_hoeveelste",
  	"weekdag" "enum_agenda_weekdag",
  	"begint" varchar,
  	"eindigt" varchar,
  	"samenvatting" varchar,
  	"tekst" varchar,
  	"gratis" boolean,
  	"foto_id" integer,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_agenda_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_agenda_v_version_niet_in_maanden" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__agenda_v_version_niet_in_maanden",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_agenda_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_titel" varchar,
  	"version_soort" "enum__agenda_v_version_soort" DEFAULT 'eenmalig',
  	"version_datum" timestamp(3) with time zone,
  	"version_hoeveelste" "enum__agenda_v_version_hoeveelste",
  	"version_weekdag" "enum__agenda_v_version_weekdag",
  	"version_begint" varchar,
  	"version_eindigt" varchar,
  	"version_samenvatting" varchar,
  	"version_tekst" varchar,
  	"version_gratis" boolean,
  	"version_foto_id" integer,
  	"version_slug" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__agenda_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "vacatures_aanbod" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"regel" varchar
  );
  
  CREATE TABLE "vacatures" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"uren" varchar,
  	"tekst" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_vacatures_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_vacatures_v_version_aanbod" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"regel" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_vacatures_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_titel" varchar,
  	"version_uren" varchar,
  	"version_tekst" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__vacatures_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "fotos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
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
  	"focal_y" numeric
  );
  
  CREATE TABLE "paginas_blocks_tekst" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tekst" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "paginas_blocks_foto_tekst" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"foto_id" integer,
  	"tekst" jsonb,
  	"kant" "enum_paginas_blocks_foto_tekst_kant" DEFAULT 'links',
  	"block_name" varchar
  );
  
  CREATE TABLE "paginas_blocks_fotostrook" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "paginas_blocks_knop" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tekst" varchar,
  	"link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "paginas" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"intro" varchar,
  	"seo_titel" varchar,
  	"seo_omschrijving" varchar,
  	"slug" varchar,
  	"in_menu" boolean,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_paginas_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "paginas_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"fotos_id" integer
  );
  
  CREATE TABLE "_paginas_v_blocks_tekst" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tekst" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_foto_tekst" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"foto_id" integer,
  	"tekst" jsonb,
  	"kant" "enum__paginas_v_blocks_foto_tekst_kant" DEFAULT 'links',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_fotostrook" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_paginas_v_blocks_knop" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tekst" varchar,
  	"link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_paginas_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_titel" varchar,
  	"version_intro" varchar,
  	"version_seo_titel" varchar,
  	"version_seo_omschrijving" varchar,
  	"version_slug" varchar,
  	"version_in_menu" boolean,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__paginas_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_paginas_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"fotos_id" integer
  );
  
  CREATE TABLE "nieuwsbrieven" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"onderwerp" varchar NOT NULL,
  	"voorregel" varchar,
  	"foto_id" integer,
  	"inhoud" jsonb NOT NULL,
  	"knop_tekst" varchar,
  	"knop_link" varchar,
  	"toon_agenda" boolean DEFAULT true,
  	"status" "enum_nieuwsbrieven_status" DEFAULT 'concept' NOT NULL,
  	"verzonden_op" timestamp(3) with time zone,
  	"aantal_verzonden" numeric DEFAULT 0,
  	"aantal_mislukt" numeric DEFAULT 0,
  	"begonnen_op" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "abonnees" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"email" varchar NOT NULL,
  	"voornaam" varchar,
  	"status" "enum_abonnees_status" DEFAULT 'wacht' NOT NULL,
  	"bron" varchar DEFAULT 'met de hand toegevoegd',
  	"toestemming" varchar,
  	"aangemeld_op" timestamp(3) with time zone,
  	"bevestigd_op" timestamp(3) with time zone,
  	"uitgeschreven_op" timestamp(3) with time zone,
  	"laatste_bevestigingsmail" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "verzendingen" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nieuwsbrief_id" integer NOT NULL,
  	"abonnee_id" integer NOT NULL,
  	"status" "enum_verzendingen_status" DEFAULT 'klaar' NOT NULL,
  	"fout" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "gebruikers_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "gebruikers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"naam" varchar NOT NULL,
  	"rol" "enum_gebruikers_rol" DEFAULT 'medewerker' NOT NULL,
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
  	"nieuws_id" integer,
  	"agenda_id" integer,
  	"vacatures_id" integer,
  	"fotos_id" integer,
  	"paginas_id" integer,
  	"nieuwsbrieven_id" integer,
  	"abonnees_id" integer,
  	"verzendingen_id" integer,
  	"gebruikers_id" integer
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
  	"gebruikers_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "kaart_lunch_secties_gerechten_extras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"prijs" numeric
  );
  
  CREATE TABLE "kaart_lunch_secties_gerechten" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"naam" varchar,
  	"prijs" numeric,
  	"omschrijving" varchar,
  	"vega" boolean,
  	"favoriet" boolean,
  	"voor_twee" boolean,
  	"label" varchar,
  	"verborgen" boolean
  );
  
  CREATE TABLE "kaart_lunch_secties" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"intro" varchar
  );
  
  CREATE TABLE "kaart_lunch_notities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"regel" varchar
  );
  
  CREATE TABLE "kaart_lunch" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"ondertitel" varchar,
  	"intro" varchar,
  	"foto_id" integer,
  	"seo_titel" varchar,
  	"seo_omschrijving" varchar,
  	"_status" "enum_kaart_lunch_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_kaart_lunch_v_version_secties_gerechten_extras" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"prijs" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_kaart_lunch_v_version_secties_gerechten" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"naam" varchar,
  	"prijs" numeric,
  	"omschrijving" varchar,
  	"vega" boolean,
  	"favoriet" boolean,
  	"voor_twee" boolean,
  	"label" varchar,
  	"verborgen" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_kaart_lunch_v_version_secties" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"intro" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_kaart_lunch_v_version_notities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"regel" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_kaart_lunch_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_titel" varchar,
  	"version_ondertitel" varchar,
  	"version_intro" varchar,
  	"version_foto_id" integer,
  	"version_seo_titel" varchar,
  	"version_seo_omschrijving" varchar,
  	"version__status" "enum__kaart_lunch_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "kaart_diner_secties_gerechten_extras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"prijs" numeric
  );
  
  CREATE TABLE "kaart_diner_secties_gerechten" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"naam" varchar,
  	"prijs" numeric,
  	"omschrijving" varchar,
  	"vega" boolean,
  	"favoriet" boolean,
  	"voor_twee" boolean,
  	"label" varchar,
  	"verborgen" boolean
  );
  
  CREATE TABLE "kaart_diner_secties" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"intro" varchar
  );
  
  CREATE TABLE "kaart_diner_notities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"regel" varchar
  );
  
  CREATE TABLE "kaart_diner" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"ondertitel" varchar,
  	"intro" varchar,
  	"foto_id" integer,
  	"seo_titel" varchar,
  	"seo_omschrijving" varchar,
  	"_status" "enum_kaart_diner_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_kaart_diner_v_version_secties_gerechten_extras" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"prijs" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_kaart_diner_v_version_secties_gerechten" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"naam" varchar,
  	"prijs" numeric,
  	"omschrijving" varchar,
  	"vega" boolean,
  	"favoriet" boolean,
  	"voor_twee" boolean,
  	"label" varchar,
  	"verborgen" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_kaart_diner_v_version_secties" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"intro" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_kaart_diner_v_version_notities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"regel" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_kaart_diner_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_titel" varchar,
  	"version_ondertitel" varchar,
  	"version_intro" varchar,
  	"version_foto_id" integer,
  	"version_seo_titel" varchar,
  	"version_seo_omschrijving" varchar,
  	"version__status" "enum__kaart_diner_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "kaart_dranken_secties_gerechten_extras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"prijs" numeric
  );
  
  CREATE TABLE "kaart_dranken_secties_gerechten" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"naam" varchar,
  	"prijs" numeric,
  	"omschrijving" varchar,
  	"vega" boolean,
  	"favoriet" boolean,
  	"voor_twee" boolean,
  	"label" varchar,
  	"verborgen" boolean
  );
  
  CREATE TABLE "kaart_dranken_secties" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"intro" varchar
  );
  
  CREATE TABLE "kaart_dranken_notities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"regel" varchar
  );
  
  CREATE TABLE "kaart_dranken" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"ondertitel" varchar,
  	"intro" varchar,
  	"foto_id" integer,
  	"seo_titel" varchar,
  	"seo_omschrijving" varchar,
  	"_status" "enum_kaart_dranken_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_kaart_dranken_v_version_secties_gerechten_extras" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"prijs" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_kaart_dranken_v_version_secties_gerechten" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"naam" varchar,
  	"prijs" numeric,
  	"omschrijving" varchar,
  	"vega" boolean,
  	"favoriet" boolean,
  	"voor_twee" boolean,
  	"label" varchar,
  	"verborgen" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_kaart_dranken_v_version_secties" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"intro" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_kaart_dranken_v_version_notities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"regel" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_kaart_dranken_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_titel" varchar,
  	"version_ondertitel" varchar,
  	"version_intro" varchar,
  	"version_foto_id" integer,
  	"version_seo_titel" varchar,
  	"version_seo_omschrijving" varchar,
  	"version__status" "enum__kaart_dranken_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "startpagina_deuren" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"tekst" varchar,
  	"foto_id" integer,
  	"link" varchar,
  	"link_tekst" varchar
  );
  
  CREATE TABLE "startpagina_reserveren_regels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"regel" varchar
  );
  
  CREATE TABLE "startpagina" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_foto_id" integer,
  	"hero_tekst" varchar,
  	"deuren_titel" varchar,
  	"deuren_tekst" varchar,
  	"verhaal_titel" varchar,
  	"verhaal_tekst" varchar,
  	"verhaal_foto_id" integer,
  	"reserveren_titel" varchar,
  	"avonden_titel" varchar,
  	"avonden_tekst" varchar,
  	"seo_titel" varchar,
  	"seo_omschrijving" varchar,
  	"_status" "enum_startpagina_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "startpagina_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"fotos_id" integer
  );
  
  CREATE TABLE "_startpagina_v_version_deuren" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"tekst" varchar,
  	"foto_id" integer,
  	"link" varchar,
  	"link_tekst" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_startpagina_v_version_reserveren_regels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"regel" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_startpagina_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_hero_foto_id" integer,
  	"version_hero_tekst" varchar,
  	"version_deuren_titel" varchar,
  	"version_deuren_tekst" varchar,
  	"version_verhaal_titel" varchar,
  	"version_verhaal_tekst" varchar,
  	"version_verhaal_foto_id" integer,
  	"version_reserveren_titel" varchar,
  	"version_avonden_titel" varchar,
  	"version_avonden_tekst" varchar,
  	"version_seo_titel" varchar,
  	"version_seo_omschrijving" varchar,
  	"version__status" "enum__startpagina_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_startpagina_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"fotos_id" integer
  );
  
  CREATE TABLE "verhaal_kroniek" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"jaar" varchar,
  	"titel" varchar,
  	"tekst" varchar
  );
  
  CREATE TABLE "verhaal_weetjes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"tekst" varchar,
  	"foto_id" integer
  );
  
  CREATE TABLE "verhaal" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"intro" varchar,
  	"foto_id" integer,
  	"brood_titel" varchar,
  	"brood_tekst" varchar,
  	"seo_titel" varchar,
  	"seo_omschrijving" varchar,
  	"_status" "enum_verhaal_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_verhaal_v_version_kroniek" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"jaar" varchar,
  	"titel" varchar,
  	"tekst" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_verhaal_v_version_weetjes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"titel" varchar,
  	"tekst" varchar,
  	"foto_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_verhaal_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_titel" varchar,
  	"version_intro" varchar,
  	"version_foto_id" integer,
  	"version_brood_titel" varchar,
  	"version_brood_tekst" varchar,
  	"version_seo_titel" varchar,
  	"version_seo_omschrijving" varchar,
  	"version__status" "enum__verhaal_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "vragen_lijst_op" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_vragen_lijst_op",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "vragen_lijst" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"vraag" varchar,
  	"antwoord" varchar
  );
  
  CREATE TABLE "vragen" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_status" "enum_vragen_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_vragen_v_version_lijst_op" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__vragen_v_version_lijst_op",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_vragen_v_version_lijst" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"vraag" varchar,
  	"antwoord" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_vragen_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version__status" "enum__vragen_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "vacatures_pagina" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"intro" varchar,
  	"contact_naam" varchar,
  	"contact_email" varchar,
  	"_status" "enum_vacatures_pagina_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_vacatures_pagina_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_intro" varchar,
  	"version_contact_naam" varchar,
  	"version_contact_email" varchar,
  	"version__status" "enum__vacatures_pagina_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "openingstijden_uitzonderingen" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"van" timestamp(3) with time zone NOT NULL,
  	"tot" timestamp(3) with time zone NOT NULL,
  	"open" boolean DEFAULT false,
  	"opent" varchar,
  	"sluit" varchar,
  	"reden" varchar
  );
  
  CREATE TABLE "openingstijden_dagen" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"dag" "enum_openingstijden_dagen_dag" NOT NULL,
  	"open" boolean,
  	"van" varchar,
  	"tot" varchar
  );
  
  CREATE TABLE "openingstijden" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"zondagen_beperkt" boolean DEFAULT true,
  	"toelichting" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_openingstijden_v_version_uitzonderingen" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"van" timestamp(3) with time zone NOT NULL,
  	"tot" timestamp(3) with time zone NOT NULL,
  	"open" boolean DEFAULT false,
  	"opent" varchar,
  	"sluit" varchar,
  	"reden" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_openingstijden_v_version_dagen" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"dag" "enum__openingstijden_v_version_dagen_dag" NOT NULL,
  	"open" boolean,
  	"van" varchar,
  	"tot" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_openingstijden_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_zondagen_beperkt" boolean DEFAULT true,
  	"version_toelichting" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "instellingen" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"naam" varchar NOT NULL,
  	"ondertitel" varchar NOT NULL,
  	"omschrijving" varchar NOT NULL,
  	"logo" "enum_instellingen_logo" DEFAULT '2',
  	"eigen_logo_id" integer,
  	"sinds" numeric DEFAULT 1991 NOT NULL,
  	"telefoon" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"straat" varchar NOT NULL,
  	"postcode" varchar NOT NULL,
  	"plaats" varchar NOT NULL,
  	"nabij" varchar NOT NULL,
  	"kaart_url" varchar NOT NULL,
  	"instagram" varchar,
  	"facebook" varchar,
  	"aankondiging_tonen" boolean DEFAULT false,
  	"aankondiging_tekst" varchar,
  	"aankondiging_link" varchar,
  	"boekeerlijk_id" varchar,
  	"boekeerlijk_url" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_instellingen_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_naam" varchar NOT NULL,
  	"version_ondertitel" varchar NOT NULL,
  	"version_omschrijving" varchar NOT NULL,
  	"version_logo" "enum__instellingen_v_version_logo" DEFAULT '2',
  	"version_eigen_logo_id" integer,
  	"version_sinds" numeric DEFAULT 1991 NOT NULL,
  	"version_telefoon" varchar NOT NULL,
  	"version_email" varchar NOT NULL,
  	"version_straat" varchar NOT NULL,
  	"version_postcode" varchar NOT NULL,
  	"version_plaats" varchar NOT NULL,
  	"version_nabij" varchar NOT NULL,
  	"version_kaart_url" varchar NOT NULL,
  	"version_instagram" varchar,
  	"version_facebook" varchar,
  	"version_aankondiging_tonen" boolean DEFAULT false,
  	"version_aankondiging_tekst" varchar,
  	"version_aankondiging_link" varchar,
  	"version_boekeerlijk_id" varchar,
  	"version_boekeerlijk_url" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "nieuws" ADD CONSTRAINT "nieuws_foto_id_fotos_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_nieuws_v" ADD CONSTRAINT "_nieuws_v_parent_id_nieuws_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."nieuws"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_nieuws_v" ADD CONSTRAINT "_nieuws_v_version_foto_id_fotos_id_fk" FOREIGN KEY ("version_foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "agenda_niet_in_maanden" ADD CONSTRAINT "agenda_niet_in_maanden_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."agenda"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "agenda" ADD CONSTRAINT "agenda_foto_id_fotos_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_agenda_v_version_niet_in_maanden" ADD CONSTRAINT "_agenda_v_version_niet_in_maanden_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_agenda_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_agenda_v" ADD CONSTRAINT "_agenda_v_parent_id_agenda_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."agenda"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_agenda_v" ADD CONSTRAINT "_agenda_v_version_foto_id_fotos_id_fk" FOREIGN KEY ("version_foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "vacatures_aanbod" ADD CONSTRAINT "vacatures_aanbod_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."vacatures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_vacatures_v_version_aanbod" ADD CONSTRAINT "_vacatures_v_version_aanbod_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_vacatures_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_vacatures_v" ADD CONSTRAINT "_vacatures_v_parent_id_vacatures_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."vacatures"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "paginas_blocks_tekst" ADD CONSTRAINT "paginas_blocks_tekst_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_blocks_foto_tekst" ADD CONSTRAINT "paginas_blocks_foto_tekst_foto_id_fotos_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "paginas_blocks_foto_tekst" ADD CONSTRAINT "paginas_blocks_foto_tekst_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_blocks_fotostrook" ADD CONSTRAINT "paginas_blocks_fotostrook_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_blocks_knop" ADD CONSTRAINT "paginas_blocks_knop_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_rels" ADD CONSTRAINT "paginas_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "paginas_rels" ADD CONSTRAINT "paginas_rels_fotos_fk" FOREIGN KEY ("fotos_id") REFERENCES "public"."fotos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_tekst" ADD CONSTRAINT "_paginas_v_blocks_tekst_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_foto_tekst" ADD CONSTRAINT "_paginas_v_blocks_foto_tekst_foto_id_fotos_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_foto_tekst" ADD CONSTRAINT "_paginas_v_blocks_foto_tekst_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_fotostrook" ADD CONSTRAINT "_paginas_v_blocks_fotostrook_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_blocks_knop" ADD CONSTRAINT "_paginas_v_blocks_knop_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v" ADD CONSTRAINT "_paginas_v_parent_id_paginas_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."paginas"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_paginas_v_rels" ADD CONSTRAINT "_paginas_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_paginas_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_paginas_v_rels" ADD CONSTRAINT "_paginas_v_rels_fotos_fk" FOREIGN KEY ("fotos_id") REFERENCES "public"."fotos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nieuwsbrieven" ADD CONSTRAINT "nieuwsbrieven_foto_id_fotos_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "verzendingen" ADD CONSTRAINT "verzendingen_nieuwsbrief_id_nieuwsbrieven_id_fk" FOREIGN KEY ("nieuwsbrief_id") REFERENCES "public"."nieuwsbrieven"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "verzendingen" ADD CONSTRAINT "verzendingen_abonnee_id_abonnees_id_fk" FOREIGN KEY ("abonnee_id") REFERENCES "public"."abonnees"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gebruikers_sessions" ADD CONSTRAINT "gebruikers_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."gebruikers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_nieuws_fk" FOREIGN KEY ("nieuws_id") REFERENCES "public"."nieuws"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_agenda_fk" FOREIGN KEY ("agenda_id") REFERENCES "public"."agenda"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_vacatures_fk" FOREIGN KEY ("vacatures_id") REFERENCES "public"."vacatures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_fotos_fk" FOREIGN KEY ("fotos_id") REFERENCES "public"."fotos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_paginas_fk" FOREIGN KEY ("paginas_id") REFERENCES "public"."paginas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_nieuwsbrieven_fk" FOREIGN KEY ("nieuwsbrieven_id") REFERENCES "public"."nieuwsbrieven"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_abonnees_fk" FOREIGN KEY ("abonnees_id") REFERENCES "public"."abonnees"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_verzendingen_fk" FOREIGN KEY ("verzendingen_id") REFERENCES "public"."verzendingen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_gebruikers_fk" FOREIGN KEY ("gebruikers_id") REFERENCES "public"."gebruikers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_gebruikers_fk" FOREIGN KEY ("gebruikers_id") REFERENCES "public"."gebruikers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "kaart_lunch_secties_gerechten_extras" ADD CONSTRAINT "kaart_lunch_secties_gerechten_extras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."kaart_lunch_secties_gerechten"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "kaart_lunch_secties_gerechten" ADD CONSTRAINT "kaart_lunch_secties_gerechten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."kaart_lunch_secties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "kaart_lunch_secties" ADD CONSTRAINT "kaart_lunch_secties_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."kaart_lunch"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "kaart_lunch_notities" ADD CONSTRAINT "kaart_lunch_notities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."kaart_lunch"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "kaart_lunch" ADD CONSTRAINT "kaart_lunch_foto_id_fotos_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_kaart_lunch_v_version_secties_gerechten_extras" ADD CONSTRAINT "_kaart_lunch_v_version_secties_gerechten_extras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_kaart_lunch_v_version_secties_gerechten"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_kaart_lunch_v_version_secties_gerechten" ADD CONSTRAINT "_kaart_lunch_v_version_secties_gerechten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_kaart_lunch_v_version_secties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_kaart_lunch_v_version_secties" ADD CONSTRAINT "_kaart_lunch_v_version_secties_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_kaart_lunch_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_kaart_lunch_v_version_notities" ADD CONSTRAINT "_kaart_lunch_v_version_notities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_kaart_lunch_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_kaart_lunch_v" ADD CONSTRAINT "_kaart_lunch_v_version_foto_id_fotos_id_fk" FOREIGN KEY ("version_foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "kaart_diner_secties_gerechten_extras" ADD CONSTRAINT "kaart_diner_secties_gerechten_extras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."kaart_diner_secties_gerechten"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "kaart_diner_secties_gerechten" ADD CONSTRAINT "kaart_diner_secties_gerechten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."kaart_diner_secties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "kaart_diner_secties" ADD CONSTRAINT "kaart_diner_secties_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."kaart_diner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "kaart_diner_notities" ADD CONSTRAINT "kaart_diner_notities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."kaart_diner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "kaart_diner" ADD CONSTRAINT "kaart_diner_foto_id_fotos_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_kaart_diner_v_version_secties_gerechten_extras" ADD CONSTRAINT "_kaart_diner_v_version_secties_gerechten_extras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_kaart_diner_v_version_secties_gerechten"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_kaart_diner_v_version_secties_gerechten" ADD CONSTRAINT "_kaart_diner_v_version_secties_gerechten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_kaart_diner_v_version_secties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_kaart_diner_v_version_secties" ADD CONSTRAINT "_kaart_diner_v_version_secties_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_kaart_diner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_kaart_diner_v_version_notities" ADD CONSTRAINT "_kaart_diner_v_version_notities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_kaart_diner_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_kaart_diner_v" ADD CONSTRAINT "_kaart_diner_v_version_foto_id_fotos_id_fk" FOREIGN KEY ("version_foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "kaart_dranken_secties_gerechten_extras" ADD CONSTRAINT "kaart_dranken_secties_gerechten_extras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."kaart_dranken_secties_gerechten"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "kaart_dranken_secties_gerechten" ADD CONSTRAINT "kaart_dranken_secties_gerechten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."kaart_dranken_secties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "kaart_dranken_secties" ADD CONSTRAINT "kaart_dranken_secties_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."kaart_dranken"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "kaart_dranken_notities" ADD CONSTRAINT "kaart_dranken_notities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."kaart_dranken"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "kaart_dranken" ADD CONSTRAINT "kaart_dranken_foto_id_fotos_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_kaart_dranken_v_version_secties_gerechten_extras" ADD CONSTRAINT "_kaart_dranken_v_version_secties_gerechten_extras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_kaart_dranken_v_version_secties_gerechten"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_kaart_dranken_v_version_secties_gerechten" ADD CONSTRAINT "_kaart_dranken_v_version_secties_gerechten_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_kaart_dranken_v_version_secties"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_kaart_dranken_v_version_secties" ADD CONSTRAINT "_kaart_dranken_v_version_secties_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_kaart_dranken_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_kaart_dranken_v_version_notities" ADD CONSTRAINT "_kaart_dranken_v_version_notities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_kaart_dranken_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_kaart_dranken_v" ADD CONSTRAINT "_kaart_dranken_v_version_foto_id_fotos_id_fk" FOREIGN KEY ("version_foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "startpagina_deuren" ADD CONSTRAINT "startpagina_deuren_foto_id_fotos_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "startpagina_deuren" ADD CONSTRAINT "startpagina_deuren_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."startpagina"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "startpagina_reserveren_regels" ADD CONSTRAINT "startpagina_reserveren_regels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."startpagina"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "startpagina" ADD CONSTRAINT "startpagina_hero_foto_id_fotos_id_fk" FOREIGN KEY ("hero_foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "startpagina" ADD CONSTRAINT "startpagina_verhaal_foto_id_fotos_id_fk" FOREIGN KEY ("verhaal_foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "startpagina_rels" ADD CONSTRAINT "startpagina_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."startpagina"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "startpagina_rels" ADD CONSTRAINT "startpagina_rels_fotos_fk" FOREIGN KEY ("fotos_id") REFERENCES "public"."fotos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_startpagina_v_version_deuren" ADD CONSTRAINT "_startpagina_v_version_deuren_foto_id_fotos_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_startpagina_v_version_deuren" ADD CONSTRAINT "_startpagina_v_version_deuren_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_startpagina_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_startpagina_v_version_reserveren_regels" ADD CONSTRAINT "_startpagina_v_version_reserveren_regels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_startpagina_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_startpagina_v" ADD CONSTRAINT "_startpagina_v_version_hero_foto_id_fotos_id_fk" FOREIGN KEY ("version_hero_foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_startpagina_v" ADD CONSTRAINT "_startpagina_v_version_verhaal_foto_id_fotos_id_fk" FOREIGN KEY ("version_verhaal_foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_startpagina_v_rels" ADD CONSTRAINT "_startpagina_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_startpagina_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_startpagina_v_rels" ADD CONSTRAINT "_startpagina_v_rels_fotos_fk" FOREIGN KEY ("fotos_id") REFERENCES "public"."fotos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "verhaal_kroniek" ADD CONSTRAINT "verhaal_kroniek_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."verhaal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "verhaal_weetjes" ADD CONSTRAINT "verhaal_weetjes_foto_id_fotos_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "verhaal_weetjes" ADD CONSTRAINT "verhaal_weetjes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."verhaal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "verhaal" ADD CONSTRAINT "verhaal_foto_id_fotos_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_verhaal_v_version_kroniek" ADD CONSTRAINT "_verhaal_v_version_kroniek_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_verhaal_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_verhaal_v_version_weetjes" ADD CONSTRAINT "_verhaal_v_version_weetjes_foto_id_fotos_id_fk" FOREIGN KEY ("foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_verhaal_v_version_weetjes" ADD CONSTRAINT "_verhaal_v_version_weetjes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_verhaal_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_verhaal_v" ADD CONSTRAINT "_verhaal_v_version_foto_id_fotos_id_fk" FOREIGN KEY ("version_foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "vragen_lijst_op" ADD CONSTRAINT "vragen_lijst_op_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."vragen_lijst"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "vragen_lijst" ADD CONSTRAINT "vragen_lijst_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."vragen"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_vragen_v_version_lijst_op" ADD CONSTRAINT "_vragen_v_version_lijst_op_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_vragen_v_version_lijst"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_vragen_v_version_lijst" ADD CONSTRAINT "_vragen_v_version_lijst_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_vragen_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "openingstijden_uitzonderingen" ADD CONSTRAINT "openingstijden_uitzonderingen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."openingstijden"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "openingstijden_dagen" ADD CONSTRAINT "openingstijden_dagen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."openingstijden"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_openingstijden_v_version_uitzonderingen" ADD CONSTRAINT "_openingstijden_v_version_uitzonderingen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_openingstijden_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_openingstijden_v_version_dagen" ADD CONSTRAINT "_openingstijden_v_version_dagen_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_openingstijden_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "instellingen" ADD CONSTRAINT "instellingen_eigen_logo_id_fotos_id_fk" FOREIGN KEY ("eigen_logo_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_instellingen_v" ADD CONSTRAINT "_instellingen_v_version_eigen_logo_id_fotos_id_fk" FOREIGN KEY ("version_eigen_logo_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "nieuws_foto_idx" ON "nieuws" USING btree ("foto_id");
  CREATE UNIQUE INDEX "nieuws_slug_idx" ON "nieuws" USING btree ("slug");
  CREATE INDEX "nieuws_updated_at_idx" ON "nieuws" USING btree ("updated_at");
  CREATE INDEX "nieuws_created_at_idx" ON "nieuws" USING btree ("created_at");
  CREATE INDEX "nieuws__status_idx" ON "nieuws" USING btree ("_status");
  CREATE INDEX "_nieuws_v_parent_idx" ON "_nieuws_v" USING btree ("parent_id");
  CREATE INDEX "_nieuws_v_version_version_foto_idx" ON "_nieuws_v" USING btree ("version_foto_id");
  CREATE INDEX "_nieuws_v_version_version_slug_idx" ON "_nieuws_v" USING btree ("version_slug");
  CREATE INDEX "_nieuws_v_version_version_updated_at_idx" ON "_nieuws_v" USING btree ("version_updated_at");
  CREATE INDEX "_nieuws_v_version_version_created_at_idx" ON "_nieuws_v" USING btree ("version_created_at");
  CREATE INDEX "_nieuws_v_version_version__status_idx" ON "_nieuws_v" USING btree ("version__status");
  CREATE INDEX "_nieuws_v_created_at_idx" ON "_nieuws_v" USING btree ("created_at");
  CREATE INDEX "_nieuws_v_updated_at_idx" ON "_nieuws_v" USING btree ("updated_at");
  CREATE INDEX "_nieuws_v_latest_idx" ON "_nieuws_v" USING btree ("latest");
  CREATE INDEX "_nieuws_v_autosave_idx" ON "_nieuws_v" USING btree ("autosave");
  CREATE INDEX "agenda_niet_in_maanden_order_idx" ON "agenda_niet_in_maanden" USING btree ("order");
  CREATE INDEX "agenda_niet_in_maanden_parent_idx" ON "agenda_niet_in_maanden" USING btree ("parent_id");
  CREATE INDEX "agenda_foto_idx" ON "agenda" USING btree ("foto_id");
  CREATE UNIQUE INDEX "agenda_slug_idx" ON "agenda" USING btree ("slug");
  CREATE INDEX "agenda_updated_at_idx" ON "agenda" USING btree ("updated_at");
  CREATE INDEX "agenda_created_at_idx" ON "agenda" USING btree ("created_at");
  CREATE INDEX "agenda__status_idx" ON "agenda" USING btree ("_status");
  CREATE INDEX "_agenda_v_version_niet_in_maanden_order_idx" ON "_agenda_v_version_niet_in_maanden" USING btree ("order");
  CREATE INDEX "_agenda_v_version_niet_in_maanden_parent_idx" ON "_agenda_v_version_niet_in_maanden" USING btree ("parent_id");
  CREATE INDEX "_agenda_v_parent_idx" ON "_agenda_v" USING btree ("parent_id");
  CREATE INDEX "_agenda_v_version_version_foto_idx" ON "_agenda_v" USING btree ("version_foto_id");
  CREATE INDEX "_agenda_v_version_version_slug_idx" ON "_agenda_v" USING btree ("version_slug");
  CREATE INDEX "_agenda_v_version_version_updated_at_idx" ON "_agenda_v" USING btree ("version_updated_at");
  CREATE INDEX "_agenda_v_version_version_created_at_idx" ON "_agenda_v" USING btree ("version_created_at");
  CREATE INDEX "_agenda_v_version_version__status_idx" ON "_agenda_v" USING btree ("version__status");
  CREATE INDEX "_agenda_v_created_at_idx" ON "_agenda_v" USING btree ("created_at");
  CREATE INDEX "_agenda_v_updated_at_idx" ON "_agenda_v" USING btree ("updated_at");
  CREATE INDEX "_agenda_v_latest_idx" ON "_agenda_v" USING btree ("latest");
  CREATE INDEX "_agenda_v_autosave_idx" ON "_agenda_v" USING btree ("autosave");
  CREATE INDEX "vacatures_aanbod_order_idx" ON "vacatures_aanbod" USING btree ("_order");
  CREATE INDEX "vacatures_aanbod_parent_id_idx" ON "vacatures_aanbod" USING btree ("_parent_id");
  CREATE INDEX "vacatures_updated_at_idx" ON "vacatures" USING btree ("updated_at");
  CREATE INDEX "vacatures_created_at_idx" ON "vacatures" USING btree ("created_at");
  CREATE INDEX "vacatures__status_idx" ON "vacatures" USING btree ("_status");
  CREATE INDEX "_vacatures_v_version_aanbod_order_idx" ON "_vacatures_v_version_aanbod" USING btree ("_order");
  CREATE INDEX "_vacatures_v_version_aanbod_parent_id_idx" ON "_vacatures_v_version_aanbod" USING btree ("_parent_id");
  CREATE INDEX "_vacatures_v_parent_idx" ON "_vacatures_v" USING btree ("parent_id");
  CREATE INDEX "_vacatures_v_version_version_updated_at_idx" ON "_vacatures_v" USING btree ("version_updated_at");
  CREATE INDEX "_vacatures_v_version_version_created_at_idx" ON "_vacatures_v" USING btree ("version_created_at");
  CREATE INDEX "_vacatures_v_version_version__status_idx" ON "_vacatures_v" USING btree ("version__status");
  CREATE INDEX "_vacatures_v_created_at_idx" ON "_vacatures_v" USING btree ("created_at");
  CREATE INDEX "_vacatures_v_updated_at_idx" ON "_vacatures_v" USING btree ("updated_at");
  CREATE INDEX "_vacatures_v_latest_idx" ON "_vacatures_v" USING btree ("latest");
  CREATE INDEX "_vacatures_v_autosave_idx" ON "_vacatures_v" USING btree ("autosave");
  CREATE INDEX "fotos_updated_at_idx" ON "fotos" USING btree ("updated_at");
  CREATE INDEX "fotos_created_at_idx" ON "fotos" USING btree ("created_at");
  CREATE UNIQUE INDEX "fotos_filename_idx" ON "fotos" USING btree ("filename");
  CREATE INDEX "paginas_blocks_tekst_order_idx" ON "paginas_blocks_tekst" USING btree ("_order");
  CREATE INDEX "paginas_blocks_tekst_parent_id_idx" ON "paginas_blocks_tekst" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_tekst_path_idx" ON "paginas_blocks_tekst" USING btree ("_path");
  CREATE INDEX "paginas_blocks_foto_tekst_order_idx" ON "paginas_blocks_foto_tekst" USING btree ("_order");
  CREATE INDEX "paginas_blocks_foto_tekst_parent_id_idx" ON "paginas_blocks_foto_tekst" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_foto_tekst_path_idx" ON "paginas_blocks_foto_tekst" USING btree ("_path");
  CREATE INDEX "paginas_blocks_foto_tekst_foto_idx" ON "paginas_blocks_foto_tekst" USING btree ("foto_id");
  CREATE INDEX "paginas_blocks_fotostrook_order_idx" ON "paginas_blocks_fotostrook" USING btree ("_order");
  CREATE INDEX "paginas_blocks_fotostrook_parent_id_idx" ON "paginas_blocks_fotostrook" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_fotostrook_path_idx" ON "paginas_blocks_fotostrook" USING btree ("_path");
  CREATE INDEX "paginas_blocks_knop_order_idx" ON "paginas_blocks_knop" USING btree ("_order");
  CREATE INDEX "paginas_blocks_knop_parent_id_idx" ON "paginas_blocks_knop" USING btree ("_parent_id");
  CREATE INDEX "paginas_blocks_knop_path_idx" ON "paginas_blocks_knop" USING btree ("_path");
  CREATE UNIQUE INDEX "paginas_slug_idx" ON "paginas" USING btree ("slug");
  CREATE INDEX "paginas_updated_at_idx" ON "paginas" USING btree ("updated_at");
  CREATE INDEX "paginas_created_at_idx" ON "paginas" USING btree ("created_at");
  CREATE INDEX "paginas__status_idx" ON "paginas" USING btree ("_status");
  CREATE INDEX "paginas_rels_order_idx" ON "paginas_rels" USING btree ("order");
  CREATE INDEX "paginas_rels_parent_idx" ON "paginas_rels" USING btree ("parent_id");
  CREATE INDEX "paginas_rels_path_idx" ON "paginas_rels" USING btree ("path");
  CREATE INDEX "paginas_rels_fotos_id_idx" ON "paginas_rels" USING btree ("fotos_id");
  CREATE INDEX "_paginas_v_blocks_tekst_order_idx" ON "_paginas_v_blocks_tekst" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_tekst_parent_id_idx" ON "_paginas_v_blocks_tekst" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_tekst_path_idx" ON "_paginas_v_blocks_tekst" USING btree ("_path");
  CREATE INDEX "_paginas_v_blocks_foto_tekst_order_idx" ON "_paginas_v_blocks_foto_tekst" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_foto_tekst_parent_id_idx" ON "_paginas_v_blocks_foto_tekst" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_foto_tekst_path_idx" ON "_paginas_v_blocks_foto_tekst" USING btree ("_path");
  CREATE INDEX "_paginas_v_blocks_foto_tekst_foto_idx" ON "_paginas_v_blocks_foto_tekst" USING btree ("foto_id");
  CREATE INDEX "_paginas_v_blocks_fotostrook_order_idx" ON "_paginas_v_blocks_fotostrook" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_fotostrook_parent_id_idx" ON "_paginas_v_blocks_fotostrook" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_fotostrook_path_idx" ON "_paginas_v_blocks_fotostrook" USING btree ("_path");
  CREATE INDEX "_paginas_v_blocks_knop_order_idx" ON "_paginas_v_blocks_knop" USING btree ("_order");
  CREATE INDEX "_paginas_v_blocks_knop_parent_id_idx" ON "_paginas_v_blocks_knop" USING btree ("_parent_id");
  CREATE INDEX "_paginas_v_blocks_knop_path_idx" ON "_paginas_v_blocks_knop" USING btree ("_path");
  CREATE INDEX "_paginas_v_parent_idx" ON "_paginas_v" USING btree ("parent_id");
  CREATE INDEX "_paginas_v_version_version_slug_idx" ON "_paginas_v" USING btree ("version_slug");
  CREATE INDEX "_paginas_v_version_version_updated_at_idx" ON "_paginas_v" USING btree ("version_updated_at");
  CREATE INDEX "_paginas_v_version_version_created_at_idx" ON "_paginas_v" USING btree ("version_created_at");
  CREATE INDEX "_paginas_v_version_version__status_idx" ON "_paginas_v" USING btree ("version__status");
  CREATE INDEX "_paginas_v_created_at_idx" ON "_paginas_v" USING btree ("created_at");
  CREATE INDEX "_paginas_v_updated_at_idx" ON "_paginas_v" USING btree ("updated_at");
  CREATE INDEX "_paginas_v_latest_idx" ON "_paginas_v" USING btree ("latest");
  CREATE INDEX "_paginas_v_autosave_idx" ON "_paginas_v" USING btree ("autosave");
  CREATE INDEX "_paginas_v_rels_order_idx" ON "_paginas_v_rels" USING btree ("order");
  CREATE INDEX "_paginas_v_rels_parent_idx" ON "_paginas_v_rels" USING btree ("parent_id");
  CREATE INDEX "_paginas_v_rels_path_idx" ON "_paginas_v_rels" USING btree ("path");
  CREATE INDEX "_paginas_v_rels_fotos_id_idx" ON "_paginas_v_rels" USING btree ("fotos_id");
  CREATE INDEX "nieuwsbrieven_foto_idx" ON "nieuwsbrieven" USING btree ("foto_id");
  CREATE INDEX "nieuwsbrieven_updated_at_idx" ON "nieuwsbrieven" USING btree ("updated_at");
  CREATE INDEX "nieuwsbrieven_created_at_idx" ON "nieuwsbrieven" USING btree ("created_at");
  CREATE UNIQUE INDEX "abonnees_email_idx" ON "abonnees" USING btree ("email");
  CREATE INDEX "abonnees_status_idx" ON "abonnees" USING btree ("status");
  CREATE INDEX "abonnees_updated_at_idx" ON "abonnees" USING btree ("updated_at");
  CREATE INDEX "abonnees_created_at_idx" ON "abonnees" USING btree ("created_at");
  CREATE INDEX "verzendingen_nieuwsbrief_idx" ON "verzendingen" USING btree ("nieuwsbrief_id");
  CREATE INDEX "verzendingen_abonnee_idx" ON "verzendingen" USING btree ("abonnee_id");
  CREATE INDEX "verzendingen_status_idx" ON "verzendingen" USING btree ("status");
  CREATE INDEX "verzendingen_updated_at_idx" ON "verzendingen" USING btree ("updated_at");
  CREATE INDEX "verzendingen_created_at_idx" ON "verzendingen" USING btree ("created_at");
  CREATE UNIQUE INDEX "nieuwsbrief_abonnee_idx" ON "verzendingen" USING btree ("nieuwsbrief_id","abonnee_id");
  CREATE INDEX "gebruikers_sessions_order_idx" ON "gebruikers_sessions" USING btree ("_order");
  CREATE INDEX "gebruikers_sessions_parent_id_idx" ON "gebruikers_sessions" USING btree ("_parent_id");
  CREATE INDEX "gebruikers_updated_at_idx" ON "gebruikers" USING btree ("updated_at");
  CREATE INDEX "gebruikers_created_at_idx" ON "gebruikers" USING btree ("created_at");
  CREATE UNIQUE INDEX "gebruikers_email_idx" ON "gebruikers" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_nieuws_id_idx" ON "payload_locked_documents_rels" USING btree ("nieuws_id");
  CREATE INDEX "payload_locked_documents_rels_agenda_id_idx" ON "payload_locked_documents_rels" USING btree ("agenda_id");
  CREATE INDEX "payload_locked_documents_rels_vacatures_id_idx" ON "payload_locked_documents_rels" USING btree ("vacatures_id");
  CREATE INDEX "payload_locked_documents_rels_fotos_id_idx" ON "payload_locked_documents_rels" USING btree ("fotos_id");
  CREATE INDEX "payload_locked_documents_rels_paginas_id_idx" ON "payload_locked_documents_rels" USING btree ("paginas_id");
  CREATE INDEX "payload_locked_documents_rels_nieuwsbrieven_id_idx" ON "payload_locked_documents_rels" USING btree ("nieuwsbrieven_id");
  CREATE INDEX "payload_locked_documents_rels_abonnees_id_idx" ON "payload_locked_documents_rels" USING btree ("abonnees_id");
  CREATE INDEX "payload_locked_documents_rels_verzendingen_id_idx" ON "payload_locked_documents_rels" USING btree ("verzendingen_id");
  CREATE INDEX "payload_locked_documents_rels_gebruikers_id_idx" ON "payload_locked_documents_rels" USING btree ("gebruikers_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_gebruikers_id_idx" ON "payload_preferences_rels" USING btree ("gebruikers_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "kaart_lunch_secties_gerechten_extras_order_idx" ON "kaart_lunch_secties_gerechten_extras" USING btree ("_order");
  CREATE INDEX "kaart_lunch_secties_gerechten_extras_parent_id_idx" ON "kaart_lunch_secties_gerechten_extras" USING btree ("_parent_id");
  CREATE INDEX "kaart_lunch_secties_gerechten_order_idx" ON "kaart_lunch_secties_gerechten" USING btree ("_order");
  CREATE INDEX "kaart_lunch_secties_gerechten_parent_id_idx" ON "kaart_lunch_secties_gerechten" USING btree ("_parent_id");
  CREATE INDEX "kaart_lunch_secties_order_idx" ON "kaart_lunch_secties" USING btree ("_order");
  CREATE INDEX "kaart_lunch_secties_parent_id_idx" ON "kaart_lunch_secties" USING btree ("_parent_id");
  CREATE INDEX "kaart_lunch_notities_order_idx" ON "kaart_lunch_notities" USING btree ("_order");
  CREATE INDEX "kaart_lunch_notities_parent_id_idx" ON "kaart_lunch_notities" USING btree ("_parent_id");
  CREATE INDEX "kaart_lunch_foto_idx" ON "kaart_lunch" USING btree ("foto_id");
  CREATE INDEX "kaart_lunch__status_idx" ON "kaart_lunch" USING btree ("_status");
  CREATE INDEX "_kaart_lunch_v_version_secties_gerechten_extras_order_idx" ON "_kaart_lunch_v_version_secties_gerechten_extras" USING btree ("_order");
  CREATE INDEX "_kaart_lunch_v_version_secties_gerechten_extras_parent_id_idx" ON "_kaart_lunch_v_version_secties_gerechten_extras" USING btree ("_parent_id");
  CREATE INDEX "_kaart_lunch_v_version_secties_gerechten_order_idx" ON "_kaart_lunch_v_version_secties_gerechten" USING btree ("_order");
  CREATE INDEX "_kaart_lunch_v_version_secties_gerechten_parent_id_idx" ON "_kaart_lunch_v_version_secties_gerechten" USING btree ("_parent_id");
  CREATE INDEX "_kaart_lunch_v_version_secties_order_idx" ON "_kaart_lunch_v_version_secties" USING btree ("_order");
  CREATE INDEX "_kaart_lunch_v_version_secties_parent_id_idx" ON "_kaart_lunch_v_version_secties" USING btree ("_parent_id");
  CREATE INDEX "_kaart_lunch_v_version_notities_order_idx" ON "_kaart_lunch_v_version_notities" USING btree ("_order");
  CREATE INDEX "_kaart_lunch_v_version_notities_parent_id_idx" ON "_kaart_lunch_v_version_notities" USING btree ("_parent_id");
  CREATE INDEX "_kaart_lunch_v_version_version_foto_idx" ON "_kaart_lunch_v" USING btree ("version_foto_id");
  CREATE INDEX "_kaart_lunch_v_version_version__status_idx" ON "_kaart_lunch_v" USING btree ("version__status");
  CREATE INDEX "_kaart_lunch_v_created_at_idx" ON "_kaart_lunch_v" USING btree ("created_at");
  CREATE INDEX "_kaart_lunch_v_updated_at_idx" ON "_kaart_lunch_v" USING btree ("updated_at");
  CREATE INDEX "_kaart_lunch_v_latest_idx" ON "_kaart_lunch_v" USING btree ("latest");
  CREATE INDEX "_kaart_lunch_v_autosave_idx" ON "_kaart_lunch_v" USING btree ("autosave");
  CREATE INDEX "kaart_diner_secties_gerechten_extras_order_idx" ON "kaart_diner_secties_gerechten_extras" USING btree ("_order");
  CREATE INDEX "kaart_diner_secties_gerechten_extras_parent_id_idx" ON "kaart_diner_secties_gerechten_extras" USING btree ("_parent_id");
  CREATE INDEX "kaart_diner_secties_gerechten_order_idx" ON "kaart_diner_secties_gerechten" USING btree ("_order");
  CREATE INDEX "kaart_diner_secties_gerechten_parent_id_idx" ON "kaart_diner_secties_gerechten" USING btree ("_parent_id");
  CREATE INDEX "kaart_diner_secties_order_idx" ON "kaart_diner_secties" USING btree ("_order");
  CREATE INDEX "kaart_diner_secties_parent_id_idx" ON "kaart_diner_secties" USING btree ("_parent_id");
  CREATE INDEX "kaart_diner_notities_order_idx" ON "kaart_diner_notities" USING btree ("_order");
  CREATE INDEX "kaart_diner_notities_parent_id_idx" ON "kaart_diner_notities" USING btree ("_parent_id");
  CREATE INDEX "kaart_diner_foto_idx" ON "kaart_diner" USING btree ("foto_id");
  CREATE INDEX "kaart_diner__status_idx" ON "kaart_diner" USING btree ("_status");
  CREATE INDEX "_kaart_diner_v_version_secties_gerechten_extras_order_idx" ON "_kaart_diner_v_version_secties_gerechten_extras" USING btree ("_order");
  CREATE INDEX "_kaart_diner_v_version_secties_gerechten_extras_parent_id_idx" ON "_kaart_diner_v_version_secties_gerechten_extras" USING btree ("_parent_id");
  CREATE INDEX "_kaart_diner_v_version_secties_gerechten_order_idx" ON "_kaart_diner_v_version_secties_gerechten" USING btree ("_order");
  CREATE INDEX "_kaart_diner_v_version_secties_gerechten_parent_id_idx" ON "_kaart_diner_v_version_secties_gerechten" USING btree ("_parent_id");
  CREATE INDEX "_kaart_diner_v_version_secties_order_idx" ON "_kaart_diner_v_version_secties" USING btree ("_order");
  CREATE INDEX "_kaart_diner_v_version_secties_parent_id_idx" ON "_kaart_diner_v_version_secties" USING btree ("_parent_id");
  CREATE INDEX "_kaart_diner_v_version_notities_order_idx" ON "_kaart_diner_v_version_notities" USING btree ("_order");
  CREATE INDEX "_kaart_diner_v_version_notities_parent_id_idx" ON "_kaart_diner_v_version_notities" USING btree ("_parent_id");
  CREATE INDEX "_kaart_diner_v_version_version_foto_idx" ON "_kaart_diner_v" USING btree ("version_foto_id");
  CREATE INDEX "_kaart_diner_v_version_version__status_idx" ON "_kaart_diner_v" USING btree ("version__status");
  CREATE INDEX "_kaart_diner_v_created_at_idx" ON "_kaart_diner_v" USING btree ("created_at");
  CREATE INDEX "_kaart_diner_v_updated_at_idx" ON "_kaart_diner_v" USING btree ("updated_at");
  CREATE INDEX "_kaart_diner_v_latest_idx" ON "_kaart_diner_v" USING btree ("latest");
  CREATE INDEX "_kaart_diner_v_autosave_idx" ON "_kaart_diner_v" USING btree ("autosave");
  CREATE INDEX "kaart_dranken_secties_gerechten_extras_order_idx" ON "kaart_dranken_secties_gerechten_extras" USING btree ("_order");
  CREATE INDEX "kaart_dranken_secties_gerechten_extras_parent_id_idx" ON "kaart_dranken_secties_gerechten_extras" USING btree ("_parent_id");
  CREATE INDEX "kaart_dranken_secties_gerechten_order_idx" ON "kaart_dranken_secties_gerechten" USING btree ("_order");
  CREATE INDEX "kaart_dranken_secties_gerechten_parent_id_idx" ON "kaart_dranken_secties_gerechten" USING btree ("_parent_id");
  CREATE INDEX "kaart_dranken_secties_order_idx" ON "kaart_dranken_secties" USING btree ("_order");
  CREATE INDEX "kaart_dranken_secties_parent_id_idx" ON "kaart_dranken_secties" USING btree ("_parent_id");
  CREATE INDEX "kaart_dranken_notities_order_idx" ON "kaart_dranken_notities" USING btree ("_order");
  CREATE INDEX "kaart_dranken_notities_parent_id_idx" ON "kaart_dranken_notities" USING btree ("_parent_id");
  CREATE INDEX "kaart_dranken_foto_idx" ON "kaart_dranken" USING btree ("foto_id");
  CREATE INDEX "kaart_dranken__status_idx" ON "kaart_dranken" USING btree ("_status");
  CREATE INDEX "_kaart_dranken_v_version_secties_gerechten_extras_order_idx" ON "_kaart_dranken_v_version_secties_gerechten_extras" USING btree ("_order");
  CREATE INDEX "_kaart_dranken_v_version_secties_gerechten_extras_parent_id_idx" ON "_kaart_dranken_v_version_secties_gerechten_extras" USING btree ("_parent_id");
  CREATE INDEX "_kaart_dranken_v_version_secties_gerechten_order_idx" ON "_kaart_dranken_v_version_secties_gerechten" USING btree ("_order");
  CREATE INDEX "_kaart_dranken_v_version_secties_gerechten_parent_id_idx" ON "_kaart_dranken_v_version_secties_gerechten" USING btree ("_parent_id");
  CREATE INDEX "_kaart_dranken_v_version_secties_order_idx" ON "_kaart_dranken_v_version_secties" USING btree ("_order");
  CREATE INDEX "_kaart_dranken_v_version_secties_parent_id_idx" ON "_kaart_dranken_v_version_secties" USING btree ("_parent_id");
  CREATE INDEX "_kaart_dranken_v_version_notities_order_idx" ON "_kaart_dranken_v_version_notities" USING btree ("_order");
  CREATE INDEX "_kaart_dranken_v_version_notities_parent_id_idx" ON "_kaart_dranken_v_version_notities" USING btree ("_parent_id");
  CREATE INDEX "_kaart_dranken_v_version_version_foto_idx" ON "_kaart_dranken_v" USING btree ("version_foto_id");
  CREATE INDEX "_kaart_dranken_v_version_version__status_idx" ON "_kaart_dranken_v" USING btree ("version__status");
  CREATE INDEX "_kaart_dranken_v_created_at_idx" ON "_kaart_dranken_v" USING btree ("created_at");
  CREATE INDEX "_kaart_dranken_v_updated_at_idx" ON "_kaart_dranken_v" USING btree ("updated_at");
  CREATE INDEX "_kaart_dranken_v_latest_idx" ON "_kaart_dranken_v" USING btree ("latest");
  CREATE INDEX "_kaart_dranken_v_autosave_idx" ON "_kaart_dranken_v" USING btree ("autosave");
  CREATE INDEX "startpagina_deuren_order_idx" ON "startpagina_deuren" USING btree ("_order");
  CREATE INDEX "startpagina_deuren_parent_id_idx" ON "startpagina_deuren" USING btree ("_parent_id");
  CREATE INDEX "startpagina_deuren_foto_idx" ON "startpagina_deuren" USING btree ("foto_id");
  CREATE INDEX "startpagina_reserveren_regels_order_idx" ON "startpagina_reserveren_regels" USING btree ("_order");
  CREATE INDEX "startpagina_reserveren_regels_parent_id_idx" ON "startpagina_reserveren_regels" USING btree ("_parent_id");
  CREATE INDEX "startpagina_hero_foto_idx" ON "startpagina" USING btree ("hero_foto_id");
  CREATE INDEX "startpagina_verhaal_foto_idx" ON "startpagina" USING btree ("verhaal_foto_id");
  CREATE INDEX "startpagina__status_idx" ON "startpagina" USING btree ("_status");
  CREATE INDEX "startpagina_rels_order_idx" ON "startpagina_rels" USING btree ("order");
  CREATE INDEX "startpagina_rels_parent_idx" ON "startpagina_rels" USING btree ("parent_id");
  CREATE INDEX "startpagina_rels_path_idx" ON "startpagina_rels" USING btree ("path");
  CREATE INDEX "startpagina_rels_fotos_id_idx" ON "startpagina_rels" USING btree ("fotos_id");
  CREATE INDEX "_startpagina_v_version_deuren_order_idx" ON "_startpagina_v_version_deuren" USING btree ("_order");
  CREATE INDEX "_startpagina_v_version_deuren_parent_id_idx" ON "_startpagina_v_version_deuren" USING btree ("_parent_id");
  CREATE INDEX "_startpagina_v_version_deuren_foto_idx" ON "_startpagina_v_version_deuren" USING btree ("foto_id");
  CREATE INDEX "_startpagina_v_version_reserveren_regels_order_idx" ON "_startpagina_v_version_reserveren_regels" USING btree ("_order");
  CREATE INDEX "_startpagina_v_version_reserveren_regels_parent_id_idx" ON "_startpagina_v_version_reserveren_regels" USING btree ("_parent_id");
  CREATE INDEX "_startpagina_v_version_version_hero_foto_idx" ON "_startpagina_v" USING btree ("version_hero_foto_id");
  CREATE INDEX "_startpagina_v_version_version_verhaal_foto_idx" ON "_startpagina_v" USING btree ("version_verhaal_foto_id");
  CREATE INDEX "_startpagina_v_version_version__status_idx" ON "_startpagina_v" USING btree ("version__status");
  CREATE INDEX "_startpagina_v_created_at_idx" ON "_startpagina_v" USING btree ("created_at");
  CREATE INDEX "_startpagina_v_updated_at_idx" ON "_startpagina_v" USING btree ("updated_at");
  CREATE INDEX "_startpagina_v_latest_idx" ON "_startpagina_v" USING btree ("latest");
  CREATE INDEX "_startpagina_v_autosave_idx" ON "_startpagina_v" USING btree ("autosave");
  CREATE INDEX "_startpagina_v_rels_order_idx" ON "_startpagina_v_rels" USING btree ("order");
  CREATE INDEX "_startpagina_v_rels_parent_idx" ON "_startpagina_v_rels" USING btree ("parent_id");
  CREATE INDEX "_startpagina_v_rels_path_idx" ON "_startpagina_v_rels" USING btree ("path");
  CREATE INDEX "_startpagina_v_rels_fotos_id_idx" ON "_startpagina_v_rels" USING btree ("fotos_id");
  CREATE INDEX "verhaal_kroniek_order_idx" ON "verhaal_kroniek" USING btree ("_order");
  CREATE INDEX "verhaal_kroniek_parent_id_idx" ON "verhaal_kroniek" USING btree ("_parent_id");
  CREATE INDEX "verhaal_weetjes_order_idx" ON "verhaal_weetjes" USING btree ("_order");
  CREATE INDEX "verhaal_weetjes_parent_id_idx" ON "verhaal_weetjes" USING btree ("_parent_id");
  CREATE INDEX "verhaal_weetjes_foto_idx" ON "verhaal_weetjes" USING btree ("foto_id");
  CREATE INDEX "verhaal_foto_idx" ON "verhaal" USING btree ("foto_id");
  CREATE INDEX "verhaal__status_idx" ON "verhaal" USING btree ("_status");
  CREATE INDEX "_verhaal_v_version_kroniek_order_idx" ON "_verhaal_v_version_kroniek" USING btree ("_order");
  CREATE INDEX "_verhaal_v_version_kroniek_parent_id_idx" ON "_verhaal_v_version_kroniek" USING btree ("_parent_id");
  CREATE INDEX "_verhaal_v_version_weetjes_order_idx" ON "_verhaal_v_version_weetjes" USING btree ("_order");
  CREATE INDEX "_verhaal_v_version_weetjes_parent_id_idx" ON "_verhaal_v_version_weetjes" USING btree ("_parent_id");
  CREATE INDEX "_verhaal_v_version_weetjes_foto_idx" ON "_verhaal_v_version_weetjes" USING btree ("foto_id");
  CREATE INDEX "_verhaal_v_version_version_foto_idx" ON "_verhaal_v" USING btree ("version_foto_id");
  CREATE INDEX "_verhaal_v_version_version__status_idx" ON "_verhaal_v" USING btree ("version__status");
  CREATE INDEX "_verhaal_v_created_at_idx" ON "_verhaal_v" USING btree ("created_at");
  CREATE INDEX "_verhaal_v_updated_at_idx" ON "_verhaal_v" USING btree ("updated_at");
  CREATE INDEX "_verhaal_v_latest_idx" ON "_verhaal_v" USING btree ("latest");
  CREATE INDEX "_verhaal_v_autosave_idx" ON "_verhaal_v" USING btree ("autosave");
  CREATE INDEX "vragen_lijst_op_order_idx" ON "vragen_lijst_op" USING btree ("order");
  CREATE INDEX "vragen_lijst_op_parent_idx" ON "vragen_lijst_op" USING btree ("parent_id");
  CREATE INDEX "vragen_lijst_order_idx" ON "vragen_lijst" USING btree ("_order");
  CREATE INDEX "vragen_lijst_parent_id_idx" ON "vragen_lijst" USING btree ("_parent_id");
  CREATE INDEX "vragen__status_idx" ON "vragen" USING btree ("_status");
  CREATE INDEX "_vragen_v_version_lijst_op_order_idx" ON "_vragen_v_version_lijst_op" USING btree ("order");
  CREATE INDEX "_vragen_v_version_lijst_op_parent_idx" ON "_vragen_v_version_lijst_op" USING btree ("parent_id");
  CREATE INDEX "_vragen_v_version_lijst_order_idx" ON "_vragen_v_version_lijst" USING btree ("_order");
  CREATE INDEX "_vragen_v_version_lijst_parent_id_idx" ON "_vragen_v_version_lijst" USING btree ("_parent_id");
  CREATE INDEX "_vragen_v_version_version__status_idx" ON "_vragen_v" USING btree ("version__status");
  CREATE INDEX "_vragen_v_created_at_idx" ON "_vragen_v" USING btree ("created_at");
  CREATE INDEX "_vragen_v_updated_at_idx" ON "_vragen_v" USING btree ("updated_at");
  CREATE INDEX "_vragen_v_latest_idx" ON "_vragen_v" USING btree ("latest");
  CREATE INDEX "_vragen_v_autosave_idx" ON "_vragen_v" USING btree ("autosave");
  CREATE INDEX "vacatures_pagina__status_idx" ON "vacatures_pagina" USING btree ("_status");
  CREATE INDEX "_vacatures_pagina_v_version_version__status_idx" ON "_vacatures_pagina_v" USING btree ("version__status");
  CREATE INDEX "_vacatures_pagina_v_created_at_idx" ON "_vacatures_pagina_v" USING btree ("created_at");
  CREATE INDEX "_vacatures_pagina_v_updated_at_idx" ON "_vacatures_pagina_v" USING btree ("updated_at");
  CREATE INDEX "_vacatures_pagina_v_latest_idx" ON "_vacatures_pagina_v" USING btree ("latest");
  CREATE INDEX "_vacatures_pagina_v_autosave_idx" ON "_vacatures_pagina_v" USING btree ("autosave");
  CREATE INDEX "openingstijden_uitzonderingen_order_idx" ON "openingstijden_uitzonderingen" USING btree ("_order");
  CREATE INDEX "openingstijden_uitzonderingen_parent_id_idx" ON "openingstijden_uitzonderingen" USING btree ("_parent_id");
  CREATE INDEX "openingstijden_dagen_order_idx" ON "openingstijden_dagen" USING btree ("_order");
  CREATE INDEX "openingstijden_dagen_parent_id_idx" ON "openingstijden_dagen" USING btree ("_parent_id");
  CREATE INDEX "_openingstijden_v_version_uitzonderingen_order_idx" ON "_openingstijden_v_version_uitzonderingen" USING btree ("_order");
  CREATE INDEX "_openingstijden_v_version_uitzonderingen_parent_id_idx" ON "_openingstijden_v_version_uitzonderingen" USING btree ("_parent_id");
  CREATE INDEX "_openingstijden_v_version_dagen_order_idx" ON "_openingstijden_v_version_dagen" USING btree ("_order");
  CREATE INDEX "_openingstijden_v_version_dagen_parent_id_idx" ON "_openingstijden_v_version_dagen" USING btree ("_parent_id");
  CREATE INDEX "_openingstijden_v_created_at_idx" ON "_openingstijden_v" USING btree ("created_at");
  CREATE INDEX "_openingstijden_v_updated_at_idx" ON "_openingstijden_v" USING btree ("updated_at");
  CREATE INDEX "instellingen_eigen_logo_idx" ON "instellingen" USING btree ("eigen_logo_id");
  CREATE INDEX "_instellingen_v_version_version_eigen_logo_idx" ON "_instellingen_v" USING btree ("version_eigen_logo_id");
  CREATE INDEX "_instellingen_v_created_at_idx" ON "_instellingen_v" USING btree ("created_at");
  CREATE INDEX "_instellingen_v_updated_at_idx" ON "_instellingen_v" USING btree ("updated_at");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "nieuws" CASCADE;
  DROP TABLE "_nieuws_v" CASCADE;
  DROP TABLE "agenda_niet_in_maanden" CASCADE;
  DROP TABLE "agenda" CASCADE;
  DROP TABLE "_agenda_v_version_niet_in_maanden" CASCADE;
  DROP TABLE "_agenda_v" CASCADE;
  DROP TABLE "vacatures_aanbod" CASCADE;
  DROP TABLE "vacatures" CASCADE;
  DROP TABLE "_vacatures_v_version_aanbod" CASCADE;
  DROP TABLE "_vacatures_v" CASCADE;
  DROP TABLE "fotos" CASCADE;
  DROP TABLE "paginas_blocks_tekst" CASCADE;
  DROP TABLE "paginas_blocks_foto_tekst" CASCADE;
  DROP TABLE "paginas_blocks_fotostrook" CASCADE;
  DROP TABLE "paginas_blocks_knop" CASCADE;
  DROP TABLE "paginas" CASCADE;
  DROP TABLE "paginas_rels" CASCADE;
  DROP TABLE "_paginas_v_blocks_tekst" CASCADE;
  DROP TABLE "_paginas_v_blocks_foto_tekst" CASCADE;
  DROP TABLE "_paginas_v_blocks_fotostrook" CASCADE;
  DROP TABLE "_paginas_v_blocks_knop" CASCADE;
  DROP TABLE "_paginas_v" CASCADE;
  DROP TABLE "_paginas_v_rels" CASCADE;
  DROP TABLE "nieuwsbrieven" CASCADE;
  DROP TABLE "abonnees" CASCADE;
  DROP TABLE "verzendingen" CASCADE;
  DROP TABLE "gebruikers_sessions" CASCADE;
  DROP TABLE "gebruikers" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "kaart_lunch_secties_gerechten_extras" CASCADE;
  DROP TABLE "kaart_lunch_secties_gerechten" CASCADE;
  DROP TABLE "kaart_lunch_secties" CASCADE;
  DROP TABLE "kaart_lunch_notities" CASCADE;
  DROP TABLE "kaart_lunch" CASCADE;
  DROP TABLE "_kaart_lunch_v_version_secties_gerechten_extras" CASCADE;
  DROP TABLE "_kaart_lunch_v_version_secties_gerechten" CASCADE;
  DROP TABLE "_kaart_lunch_v_version_secties" CASCADE;
  DROP TABLE "_kaart_lunch_v_version_notities" CASCADE;
  DROP TABLE "_kaart_lunch_v" CASCADE;
  DROP TABLE "kaart_diner_secties_gerechten_extras" CASCADE;
  DROP TABLE "kaart_diner_secties_gerechten" CASCADE;
  DROP TABLE "kaart_diner_secties" CASCADE;
  DROP TABLE "kaart_diner_notities" CASCADE;
  DROP TABLE "kaart_diner" CASCADE;
  DROP TABLE "_kaart_diner_v_version_secties_gerechten_extras" CASCADE;
  DROP TABLE "_kaart_diner_v_version_secties_gerechten" CASCADE;
  DROP TABLE "_kaart_diner_v_version_secties" CASCADE;
  DROP TABLE "_kaart_diner_v_version_notities" CASCADE;
  DROP TABLE "_kaart_diner_v" CASCADE;
  DROP TABLE "kaart_dranken_secties_gerechten_extras" CASCADE;
  DROP TABLE "kaart_dranken_secties_gerechten" CASCADE;
  DROP TABLE "kaart_dranken_secties" CASCADE;
  DROP TABLE "kaart_dranken_notities" CASCADE;
  DROP TABLE "kaart_dranken" CASCADE;
  DROP TABLE "_kaart_dranken_v_version_secties_gerechten_extras" CASCADE;
  DROP TABLE "_kaart_dranken_v_version_secties_gerechten" CASCADE;
  DROP TABLE "_kaart_dranken_v_version_secties" CASCADE;
  DROP TABLE "_kaart_dranken_v_version_notities" CASCADE;
  DROP TABLE "_kaart_dranken_v" CASCADE;
  DROP TABLE "startpagina_deuren" CASCADE;
  DROP TABLE "startpagina_reserveren_regels" CASCADE;
  DROP TABLE "startpagina" CASCADE;
  DROP TABLE "startpagina_rels" CASCADE;
  DROP TABLE "_startpagina_v_version_deuren" CASCADE;
  DROP TABLE "_startpagina_v_version_reserveren_regels" CASCADE;
  DROP TABLE "_startpagina_v" CASCADE;
  DROP TABLE "_startpagina_v_rels" CASCADE;
  DROP TABLE "verhaal_kroniek" CASCADE;
  DROP TABLE "verhaal_weetjes" CASCADE;
  DROP TABLE "verhaal" CASCADE;
  DROP TABLE "_verhaal_v_version_kroniek" CASCADE;
  DROP TABLE "_verhaal_v_version_weetjes" CASCADE;
  DROP TABLE "_verhaal_v" CASCADE;
  DROP TABLE "vragen_lijst_op" CASCADE;
  DROP TABLE "vragen_lijst" CASCADE;
  DROP TABLE "vragen" CASCADE;
  DROP TABLE "_vragen_v_version_lijst_op" CASCADE;
  DROP TABLE "_vragen_v_version_lijst" CASCADE;
  DROP TABLE "_vragen_v" CASCADE;
  DROP TABLE "vacatures_pagina" CASCADE;
  DROP TABLE "_vacatures_pagina_v" CASCADE;
  DROP TABLE "openingstijden_uitzonderingen" CASCADE;
  DROP TABLE "openingstijden_dagen" CASCADE;
  DROP TABLE "openingstijden" CASCADE;
  DROP TABLE "_openingstijden_v_version_uitzonderingen" CASCADE;
  DROP TABLE "_openingstijden_v_version_dagen" CASCADE;
  DROP TABLE "_openingstijden_v" CASCADE;
  DROP TABLE "instellingen" CASCADE;
  DROP TABLE "_instellingen_v" CASCADE;
  DROP TYPE "public"."enum_nieuws_status";
  DROP TYPE "public"."enum__nieuws_v_version_status";
  DROP TYPE "public"."enum_agenda_niet_in_maanden";
  DROP TYPE "public"."enum_agenda_soort";
  DROP TYPE "public"."enum_agenda_hoeveelste";
  DROP TYPE "public"."enum_agenda_weekdag";
  DROP TYPE "public"."enum_agenda_status";
  DROP TYPE "public"."enum__agenda_v_version_niet_in_maanden";
  DROP TYPE "public"."enum__agenda_v_version_soort";
  DROP TYPE "public"."enum__agenda_v_version_hoeveelste";
  DROP TYPE "public"."enum__agenda_v_version_weekdag";
  DROP TYPE "public"."enum__agenda_v_version_status";
  DROP TYPE "public"."enum_vacatures_status";
  DROP TYPE "public"."enum__vacatures_v_version_status";
  DROP TYPE "public"."enum_paginas_blocks_foto_tekst_kant";
  DROP TYPE "public"."enum_paginas_status";
  DROP TYPE "public"."enum__paginas_v_blocks_foto_tekst_kant";
  DROP TYPE "public"."enum__paginas_v_version_status";
  DROP TYPE "public"."enum_nieuwsbrieven_status";
  DROP TYPE "public"."enum_abonnees_status";
  DROP TYPE "public"."enum_verzendingen_status";
  DROP TYPE "public"."enum_gebruikers_rol";
  DROP TYPE "public"."enum_kaart_lunch_status";
  DROP TYPE "public"."enum__kaart_lunch_v_version_status";
  DROP TYPE "public"."enum_kaart_diner_status";
  DROP TYPE "public"."enum__kaart_diner_v_version_status";
  DROP TYPE "public"."enum_kaart_dranken_status";
  DROP TYPE "public"."enum__kaart_dranken_v_version_status";
  DROP TYPE "public"."enum_startpagina_status";
  DROP TYPE "public"."enum__startpagina_v_version_status";
  DROP TYPE "public"."enum_verhaal_status";
  DROP TYPE "public"."enum__verhaal_v_version_status";
  DROP TYPE "public"."enum_vragen_lijst_op";
  DROP TYPE "public"."enum_vragen_status";
  DROP TYPE "public"."enum__vragen_v_version_lijst_op";
  DROP TYPE "public"."enum__vragen_v_version_status";
  DROP TYPE "public"."enum_vacatures_pagina_status";
  DROP TYPE "public"."enum__vacatures_pagina_v_version_status";
  DROP TYPE "public"."enum_openingstijden_dagen_dag";
  DROP TYPE "public"."enum__openingstijden_v_version_dagen_dag";
  DROP TYPE "public"."enum_instellingen_logo";
  DROP TYPE "public"."enum__instellingen_v_version_logo";`)
}
