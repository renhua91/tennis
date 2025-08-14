import { useLocation } from "wouter";
import { Home, BarChart3, Trophy, Plus, User } from "lucide-react";

export default function Navigation() {
  const [location, navigate] = useLocation();

  const navItems = [
    { path: "/", label: "首页", icon: Home },
    { path: "/analysis", label: "分析", icon: BarChart3 },
    { path: "/upload", label: "", icon: Plus, isUpload: true },
    { path: "/progress", label: "进步", icon: Trophy },
    { path: "/profile", label: "我的", icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 safe-area-bottom">
      <div className="flex justify-around items-center max-w-sm mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path;
          
          if (item.isUpload) {
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="flex flex-col items-center justify-center w-12 h-12 bg-nike-orange rounded-full transform transition hover:scale-105 active:scale-95"
              >
                <Icon className="w-6 h-6 text-white" />
              </button>
            );
          }

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-black' : 'text-gray-400'}`} />
              <span className={`text-xs font-medium ${isActive ? 'text-black' : 'text-gray-400'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
