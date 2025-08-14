import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertVideoSchema, insertAnalysisReportSchema, insertTrainingProgressSchema } from "@shared/schema";
import multer from "multer";
import path from "path";

// Configure multer for video uploads
const upload = multer({
  dest: 'uploads/',
  limits: {
    fileSize: 100 * 1024 * 1024, // 100MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['video/mp4', 'video/mov', 'video/avi', 'video/quicktime'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('只支持 MP4, MOV, AVI 格式的视频文件'));
    }
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Video routes
  app.post('/api/videos/upload', upload.single('video'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: '请选择要上传的视频文件' });
      }

      const videoData = {
        userId: req.body.userId || 'default-user', // In real app, get from session
        filename: req.file.filename,
        originalName: req.file.originalname,
        duration: null, // Would be extracted from video metadata
      };

      const video = await storage.createVideo(videoData);
      
      // Simulate AI processing - in real app, this would be async
      setTimeout(async () => {
        await storage.updateVideoStatus(video.id, 'completed');
        
        // Generate mock analysis report
        const analysisData = {
          videoId: video.id,
          userId: video.userId,
          forehandSpeed: 90 + Math.random() * 60, // 90-150 km/h
          backhandSpeed: 80 + Math.random() * 50, // 80-130 km/h
          racketAngle: 15 + Math.random() * 30, // 15-45 degrees
          ballContactHeight: 80 + Math.random() * 40, // 80-120 cm
          consistency: 60 + Math.random() * 35, // 60-95%
          accuracy: 55 + Math.random() * 40, // 55-95%
          reactionTime: 0.5 + Math.random() * 0.5, // 0.5-1.0s
          courtCoverage: 50 + Math.random() * 40, // 50-90%
          attackDefenseRatio: 40 + Math.random() * 40, // 40-80% attack
          averageRallyLength: 4 + Math.random() * 8, // 4-12 shots
          winners: Math.floor(Math.random() * 30), // 0-30
          errors: Math.floor(Math.random() * 20), // 0-20
          movementData: {
            positions: [
              { x: 0.3, y: 0.7, frequency: 15 },
              { x: 0.7, y: 0.3, frequency: 12 },
              { x: 0.5, y: 0.8, frequency: 20 },
              { x: 0.2, y: 0.4, frequency: 8 },
            ]
          },
          shotDistribution: {
            forehand: { crosscourt: 45, downtheline: 25, shortangle: 30 },
            backhand: { crosscourt: 40, downtheline: 35, shortangle: 25 }
          },
          suggestions: [
            {
              type: "技术改进",
              title: "加强反手训练",
              description: "你的反手速度比职业平均低32%，建议每周进行3次专项反手练习",
              priority: "high"
            },
            {
              type: "步法训练",
              title: "提升场地覆盖",
              description: "加强步法训练，特别是向后场移动的反应速度",
              priority: "medium"
            },
            {
              type: "战术调整",
              title: "增加网前进攻",
              description: "增加网前进攻频率，你的底线击球已经很稳定",
              priority: "low"
            }
          ],
          trainingPlan: {
            weekly: [
              { day: "周一", focus: "正手技术", duration: 60 },
              { day: "周三", focus: "反手强化", duration: 90 },
              { day: "周五", focus: "步法训练", duration: 45 },
              { day: "周日", focus: "实战练习", duration: 120 }
            ]
          }
        };

        await storage.createAnalysisReport(analysisData);
      }, 3000); // 3 second delay to simulate processing

      res.json({ message: '视频上传成功，正在分析中...', video });
    } catch (error) {
      console.error('Video upload error:', error);
      res.status(500).json({ message: '上传失败，请重试' });
    }
  });

  app.get('/api/videos/:userId', async (req, res) => {
    try {
      const videos = await storage.getUserVideos(req.params.userId);
      res.json(videos);
    } catch (error) {
      console.error('Get videos error:', error);
      res.status(500).json({ message: '获取视频列表失败' });
    }
  });

  // Analysis routes
  app.get('/api/analysis/:userId', async (req, res) => {
    try {
      const reports = await storage.getUserAnalysisReports(req.params.userId);
      res.json(reports);
    } catch (error) {
      console.error('Get analysis reports error:', error);
      res.status(500).json({ message: '获取分析报告失败' });
    }
  });

  app.get('/api/analysis/video/:videoId', async (req, res) => {
    try {
      const report = await storage.getAnalysisReportByVideoId(req.params.videoId);
      if (!report) {
        return res.status(404).json({ message: '分析报告未找到' });
      }
      res.json(report);
    } catch (error) {
      console.error('Get analysis report error:', error);
      res.status(500).json({ message: '获取分析报告失败' });
    }
  });

  // Progress routes
  app.get('/api/progress/:userId', async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;
      const progress = await storage.getUserProgress(req.params.userId, limit);
      res.json(progress);
    } catch (error) {
      console.error('Get progress error:', error);
      res.status(500).json({ message: '获取进度数据失败' });
    }
  });

  app.post('/api/progress', async (req, res) => {
    try {
      const progressData = insertTrainingProgressSchema.parse(req.body);
      const progress = await storage.createProgress(progressData);
      res.json(progress);
    } catch (error) {
      console.error('Create progress error:', error);
      res.status(400).json({ message: '创建进度记录失败' });
    }
  });

  // Dashboard stats
  app.get('/api/stats/:userId', async (req, res) => {
    try {
      const reports = await storage.getUserAnalysisReports(req.params.userId);
      const progress = await storage.getUserProgress(req.params.userId, 7);
      
      // Calculate stats from recent reports
      const recentReport = reports[0];
      const stats = {
        trainingTime: 45, // Mock data
        accuracy: recentReport?.accuracy || 75,
        improvement: progress.length > 1 ? 
          Math.round((progress[0].overallScore || 0) - (progress[1].overallScore || 0)) : 
          12,
        totalVideos: reports.length,
        avgForehandSpeed: recentReport?.forehandSpeed || 118,
        avgBackhandSpeed: recentReport?.backhandSpeed || 95,
        consistency: recentReport?.consistency || 87,
        reactionTime: recentReport?.reactionTime || 0.68,
        coverage: recentReport?.courtCoverage || 78,
        rallyLength: recentReport?.averageRallyLength || 6.4,
        winners: recentReport?.winners || 23
      };

      res.json(stats);
    } catch (error) {
      console.error('Get stats error:', error);
      res.status(500).json({ message: '获取统计数据失败' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
