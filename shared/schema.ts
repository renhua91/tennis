import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, jsonb, integer, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const videos = pgTable("videos", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  filename: text("filename").notNull(),
  originalName: text("original_name").notNull(),
  duration: integer("duration"), // in seconds
  uploadedAt: timestamp("uploaded_at").defaultNow(),
  status: text("status").default("pending"), // pending, processing, completed, failed
});

export const analysisReports = pgTable("analysis_reports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  videoId: varchar("video_id").references(() => videos.id).notNull(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  
  // 击球动作分析
  forehandSpeed: real("forehand_speed"), // km/h
  backhandSpeed: real("backhand_speed"), // km/h
  racketAngle: real("racket_angle"), // degrees
  ballContactHeight: real("ball_contact_height"), // cm
  consistency: real("consistency"), // percentage
  accuracy: real("accuracy"), // percentage
  
  // 步法与站位评估
  reactionTime: real("reaction_time"), // seconds
  courtCoverage: real("court_coverage"), // percentage
  movementData: jsonb("movement_data"), // JSON with position coordinates
  
  // 战术与击球分布
  attackDefenseRatio: real("attack_defense_ratio"), // percentage attack
  averageRallyLength: real("average_rally_length"),
  winners: integer("winners"),
  errors: integer("errors"),
  shotDistribution: jsonb("shot_distribution"), // JSON with court position data
  
  // 改进建议
  suggestions: jsonb("suggestions"), // JSON array of improvement suggestions
  trainingPlan: jsonb("training_plan"), // JSON with recommended exercises
  
  createdAt: timestamp("created_at").defaultNow(),
});

export const trainingProgress = pgTable("training_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  date: timestamp("date").defaultNow(),
  overallScore: real("overall_score"), // 0-100
  technicalScore: real("technical_score"), // 0-100
  tacticalScore: real("tactical_score"), // 0-100
  fitnessScore: real("fitness_score"), // 0-100
  trainingTime: integer("training_time"), // minutes
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertVideoSchema = createInsertSchema(videos).omit({
  id: true,
  uploadedAt: true,
  status: true,
});

export const insertAnalysisReportSchema = createInsertSchema(analysisReports).omit({
  id: true,
  createdAt: true,
});

export const insertTrainingProgressSchema = createInsertSchema(trainingProgress).omit({
  id: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertVideo = z.infer<typeof insertVideoSchema>;
export type Video = typeof videos.$inferSelect;
export type InsertAnalysisReport = z.infer<typeof insertAnalysisReportSchema>;
export type AnalysisReport = typeof analysisReports.$inferSelect;
export type InsertTrainingProgress = z.infer<typeof insertTrainingProgressSchema>;
export type TrainingProgress = typeof trainingProgress.$inferSelect;
