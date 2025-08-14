import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Upload, X, Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { apiRequest } from "@/lib/queryClient";

export default function UploadPage() {
  const [, navigate] = useLocation();
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { toast } = useToast();

  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('video', file);
      formData.append('userId', 'default-user');
      
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 95) {
            clearInterval(progressInterval);
            return 95;
          }
          return prev + Math.random() * 15;
        });
      }, 200);

      const response = await apiRequest('POST', '/api/videos/upload', formData);
      
      clearInterval(progressInterval);
      setUploadProgress(100);
      
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "上传成功！",
        description: "视频正在分析中，请稍后查看结果",
      });
      
      setTimeout(() => {
        navigate('/');
      }, 2000);
    },
    onError: (error: any) => {
      setUploadProgress(0);
      toast({
        title: "上传失败",
        description: error.message || "请检查网络连接后重试",
        variant: "destructive",
      });
    },
  });

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (file: File) => {
    // Validate file type
    const allowedTypes = ['video/mp4', 'video/mov', 'video/avi', 'video/quicktime'];
    if (!allowedTypes.includes(file.type)) {
      toast({
        title: "文件格式不支持",
        description: "请上传 MP4、MOV 或 AVI 格式的视频文件",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (100MB limit)
    if (file.size > 100 * 1024 * 1024) {
      toast({
        title: "文件过大",
        description: "视频文件大小不能超过 100MB",
        variant: "destructive",
      });
      return;
    }

    setSelectedFile(file);
  };

  const handleUpload = () => {
    if (selectedFile) {
      uploadMutation.mutate(selectedFile);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-6 pb-20 px-4 safe-area-top">
      <div className="max-w-sm mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold font-display">上传训练视频</h1>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/')}
            className="p-2"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Upload Card */}
        <Card className="nike-card mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Upload className="w-5 h-5 text-nike-orange" />
              <span>选择视频文件</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!selectedFile ? (
              <div
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                  dragActive 
                    ? 'border-nike-orange bg-orange-50' 
                    : 'border-gray-300 hover:border-nike-orange'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <div className="mb-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Upload className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-600 mb-2">拖拽视频文件到此处</p>
                  <p className="text-sm text-gray-400 mb-4">支持 MP4, MOV, AVI 格式，最大 100MB</p>
                </div>
                
                <input
                  type="file"
                  accept="video/mp4,video/mov,video/avi,video/quicktime"
                  onChange={handleFileInputChange}
                  className="hidden"
                  id="video-upload"
                />
                <label htmlFor="video-upload">
                  <Button asChild className="bg-black text-white hover:bg-gray-800">
                    <span>选择文件</span>
                  </Button>
                </label>
              </div>
            ) : (
              <div className="space-y-4">
                {/* File Info */}
                <div className="flex items-start space-x-3 p-4 bg-gray-50 rounded-xl">
                  <div className="w-10 h-10 bg-nike-orange rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm">🎬</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold truncate">{selectedFile.name}</p>
                    <p className="text-sm text-gray-500">{formatFileSize(selectedFile.size)}</p>
                  </div>
                  {!uploadMutation.isPending && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedFile(null)}
                      className="p-1"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </div>

                {/* Upload Progress */}
                {uploadMutation.isPending && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>上传进度</span>
                      <span>{Math.round(uploadProgress)}%</span>
                    </div>
                    <Progress value={uploadProgress} className="h-2" />
                  </div>
                )}

                {/* Upload Success */}
                {uploadMutation.isSuccess && (
                  <div className="flex items-center space-x-2 text-success-green">
                    <Check className="w-5 h-5" />
                    <span className="font-semibold">上传完成！正在分析视频...</span>
                  </div>
                )}

                {/* Upload Error */}
                {uploadMutation.isError && (
                  <div className="flex items-center space-x-2 text-error-red">
                    <AlertCircle className="w-5 h-5" />
                    <span className="font-semibold">上传失败，请重试</span>
                  </div>
                )}

                {/* Upload Button */}
                {!uploadMutation.isPending && !uploadMutation.isSuccess && (
                  <Button
                    onClick={handleUpload}
                    disabled={uploadMutation.isPending}
                    className="w-full nike-button"
                  >
                    开始分析
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tips Card */}
        <Card className="nike-card">
          <CardContent className="p-6">
            <h3 className="font-bold mb-4 flex items-center">
              <div className="w-6 h-6 bg-electric-blue rounded mr-3 flex items-center justify-center">
                <span className="text-white text-sm">💡</span>
              </div>
              拍摄建议
            </h3>
            
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-nike-orange rounded-full mt-2 flex-shrink-0" />
                <p>保持摄像头稳定，建议使用三脚架固定</p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-nike-orange rounded-full mt-2 flex-shrink-0" />
                <p>确保整个球场和球员都在画面内</p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-nike-orange rounded-full mt-2 flex-shrink-0" />
                <p>避免逆光拍摄，保证画面清晰度</p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-nike-orange rounded-full mt-2 flex-shrink-0" />
                <p>建议录制完整的回合，便于分析步法和战术</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
