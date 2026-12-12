import { Link, NavLink } from "react-router";
import {
  BulbOutlined,
  FlagOutlined,
  HeartOutlined,
  HistoryOutlined,
} from "@ant-design/icons";

import styles from "./Sidebar.module.scss";

interface SidebarProps {
  onNavigate?: () => void;
}

export const Sidebar = ({ onNavigate }: SidebarProps) => {
  return (
    <div className={styles.sidebar}>
      <Link to="/" className={styles.logoLink} onClick={onNavigate}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>A</div>
          <span>Arterio</span>
        </div>
      </Link>

      <div className={styles.navigation}>
        <span className={styles.sectionTitle}>МЕНЮ</span>

        <NavLink
          to="/insights"
          onClick={onNavigate}
          className={({ isActive }) =>
            `${styles.navLink} ${isActive ? styles.active : ""}`
          }
        >
          <BulbOutlined />
          <span>Инсайты</span>
        </NavLink>

        <NavLink
          to="/goals"
          onClick={onNavigate}
          className={({ isActive }) =>
            `${styles.navLink} ${isActive ? styles.active : ""}`
          }
        >
          <FlagOutlined />
          <span>Мои цели</span>
        </NavLink>

        <NavLink
          to="/mood"
          onClick={onNavigate}
          className={({ isActive }) =>
            `${styles.navLink} ${isActive ? styles.active : ""}`
          }
        >
          <HeartOutlined />
          <span>Дневник настроения</span>
        </NavLink>

        <NavLink
          to="/statistics"
          onClick={onNavigate}
          className={({ isActive }) =>
            `${styles.navLink} ${isActive ? styles.active : ""}`
          }
        >
          <HistoryOutlined />
          <span>Статистика</span>
        </NavLink>
      </div>

      <div className={styles.bottom}>
        <div className={styles.profile}>
          <div className={styles.avatar}>A</div>
          <div className={styles.profileInfo}>
            <span className={styles.profileName}>Моё пространство</span>
            <span className={styles.profileDescription}>
              Личное пространство
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
