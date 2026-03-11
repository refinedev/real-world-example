import { useGetIdentity } from "@refinedev/core";
import { Link, useLocation } from "react-router-dom";
import { IUser } from "../interfaces";

export const BottomNav: React.FC = () => {
  const { data: user } = useGetIdentity<IUser>();
  const location = useLocation();
  const isLoggedIn = !!user;

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path);
  };

  return (
    <nav className="bottom-nav">
      <Link to="/" className={`nav-item ${isActive("/") && !isActive("/topics") && !isActive("/profile") ? "active" : ""}`}>
        <i className="ion-home"></i>
        <span>首页</span>
      </Link>
      
      <Link to="/topics" className={`nav-item ${isActive("/topics") || isActive("/topic/") ? "active" : ""}`}>
        <i className="ion-ios-list"></i>
        <span>专题</span>
      </Link>
      
      {isLoggedIn ? (
        <>
          <Link to="/editor" className="nav-item create-btn">
            <div className="create-btn-inner">
              <i className="ion-compose"></i>
            </div>
          </Link>
          
          <Link to="/settings" className={`nav-item ${isActive("/settings") ? "active" : ""}`}>
            <i className="ion-gear-a"></i>
            <span>设置</span>
          </Link>
          
          <Link to={`/profile/${user?.username}`} className={`nav-item ${isActive("/profile") ? "active" : ""}`}>
            <img src={user?.image || "https://api.dicebear.com/7.x/avataaars/svg?seed=default"} alt="profile" className="nav-avatar" />
            <span>我的</span>
          </Link>
        </>
      ) : (
        <>
          <Link to="/login" className="nav-item">
            <i className="ion-log-in"></i>
            <span>登录</span>
          </Link>
          
          <Link to="/register" className="nav-item">
            <i className="ion-person-add"></i>
            <span>注册</span>
          </Link>
        </>
      )}
    </nav>
  );
};
