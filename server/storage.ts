import { type User, type InsertUser, type Video, type InsertVideo, type AnalysisReport, type InsertAnalysisReport, type TrainingProgress, type InsertTrainingProgress } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Videos
  getVideo(id: string): Promise<Video | undefined>;
  getUserVideos(userId: string): Promise<Video[]>;
  createVideo(video: InsertVideo): Promise<Video>;
  updateVideoStatus(id: string, status: string): Promise<void>;
  
  // Analysis Reports
  getAnalysisReport(id: string): Promise<AnalysisReport | undefined>;
  getAnalysisReportByVideoId(videoId: string): Promise<AnalysisReport | undefined>;
  getUserAnalysisReports(userId: string): Promise<AnalysisReport[]>;
  createAnalysisReport(report: InsertAnalysisReport): Promise<AnalysisReport>;
  
  // Training Progress
  getUserProgress(userId: string, limit?: number): Promise<TrainingProgress[]>;
  createProgress(progress: InsertTrainingProgress): Promise<TrainingProgress>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private videos: Map<string, Video>;
  private analysisReports: Map<string, AnalysisReport>;
  private trainingProgress: Map<string, TrainingProgress>;

  constructor() {
    this.users = new Map();
    this.videos = new Map();
    this.analysisReports = new Map();
    this.trainingProgress = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  async getVideo(id: string): Promise<Video | undefined> {
    return this.videos.get(id);
  }

  async getUserVideos(userId: string): Promise<Video[]> {
    return Array.from(this.videos.values()).filter(
      (video) => video.userId === userId,
    );
  }

  async createVideo(insertVideo: InsertVideo): Promise<Video> {
    const id = randomUUID();
    const video: Video = {
      ...insertVideo,
      id,
      uploadedAt: new Date(),
      status: "pending",
    };
    this.videos.set(id, video);
    return video;
  }

  async updateVideoStatus(id: string, status: string): Promise<void> {
    const video = this.videos.get(id);
    if (video) {
      this.videos.set(id, { ...video, status });
    }
  }

  async getAnalysisReport(id: string): Promise<AnalysisReport | undefined> {
    return this.analysisReports.get(id);
  }

  async getAnalysisReportByVideoId(videoId: string): Promise<AnalysisReport | undefined> {
    return Array.from(this.analysisReports.values()).find(
      (report) => report.videoId === videoId,
    );
  }

  async getUserAnalysisReports(userId: string): Promise<AnalysisReport[]> {
    return Array.from(this.analysisReports.values()).filter(
      (report) => report.userId === userId,
    );
  }

  async createAnalysisReport(insertReport: InsertAnalysisReport): Promise<AnalysisReport> {
    const id = randomUUID();
    const report: AnalysisReport = {
      ...insertReport,
      id,
      createdAt: new Date(),
    };
    this.analysisReports.set(id, report);
    return report;
  }

  async getUserProgress(userId: string, limit = 30): Promise<TrainingProgress[]> {
    return Array.from(this.trainingProgress.values())
      .filter((progress) => progress.userId === userId)
      .sort((a, b) => new Date(b.date!).getTime() - new Date(a.date!).getTime())
      .slice(0, limit);
  }

  async createProgress(insertProgress: InsertTrainingProgress): Promise<TrainingProgress> {
    const id = randomUUID();
    const progress: TrainingProgress = {
      ...insertProgress,
      id,
      date: insertProgress.date || new Date(),
    };
    this.trainingProgress.set(id, progress);
    return progress;
  }
}

export const storage = new MemStorage();
