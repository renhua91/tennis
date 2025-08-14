export const mockStats = {
  trainingTime: 45,
  accuracy: 87,
  improvement: 12,
  totalVideos: 3,
  avgForehandSpeed: 118,
  avgBackhandSpeed: 95,
  consistency: 87,
  reactionTime: 0.68,
  coverage: 78,
  rallyLength: 6.4,
  winners: 23
};

export const mockAnalysisReport = {
  id: "mock-report-1",
  videoId: "mock-video-1",
  userId: "default-user",
  forehandSpeed: 118,
  backhandSpeed: 95,
  racketAngle: 32,
  ballContactHeight: 95,
  consistency: 87,
  accuracy: 71,
  reactionTime: 0.68,
  courtCoverage: 78,
  attackDefenseRatio: 65,
  averageRallyLength: 6.4,
  winners: 23,
  errors: 8,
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
  },
  createdAt: new Date()
};

export const mockProgressData = [
  { date: new Date(), overallScore: 85, technicalScore: 82, tacticalScore: 88, fitnessScore: 80 },
  { date: new Date(Date.now() - 86400000), overallScore: 78, technicalScore: 75, tacticalScore: 85, fitnessScore: 82 },
  { date: new Date(Date.now() - 2 * 86400000), overallScore: 72, technicalScore: 70, tacticalScore: 78, fitnessScore: 79 },
  { date: new Date(Date.now() - 3 * 86400000), overallScore: 68, technicalScore: 68, tacticalScore: 72, fitnessScore: 75 },
  { date: new Date(Date.now() - 4 * 86400000), overallScore: 75, technicalScore: 73, tacticalScore: 80, fitnessScore: 71 },
  { date: new Date(Date.now() - 5 * 86400000), overallScore: 71, technicalScore: 69, tacticalScore: 76, fitnessScore: 73 },
  { date: new Date(Date.now() - 6 * 86400000), overallScore: 67, technicalScore: 65, tacticalScore: 70, fitnessScore: 68 },
];

export const proPlayerAverages = {
  forehandSpeed: 152,
  backhandSpeed: 140,
  consistency: 92,
  accuracy: 88,
  reactionTime: 0.42,
  courtCoverage: 95
};
