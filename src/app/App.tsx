import { ConfigProvider, App as AntdApp } from "antd";
import ruRU from "antd/locale/ru_RU";
import { Route, Routes, HashRouter } from "react-router";
import { GoalDetailsPage, GoalsPage } from "@/pages/goals-page";
import { InsightsPage } from "@/pages/insights-page";
import { MoodPage } from "@/pages/mood-page";
import { StatisticsPage } from "@/pages/statistics-page";
import { MainLayout } from "@/widgets/main-layout";
import { LandingPage } from "@/pages/landing-page";

function App() {
  return (
    <ConfigProvider
      locale={ruRU}
      theme={{
        token: {
          colorPrimary: "#59D5D5",
          colorBgLayout: "#F4F6F7",
          colorBgContainer: "#FFFFFF",
          colorText: "#20242B",
          colorTextSecondary: "#929BA4",
          borderRadius: 12,
          fontFamily: "Inter, sans-serif",
        },
      }}
    >
      <AntdApp>
        <HashRouter>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/insights" element={<InsightsPage />} />
              <Route path="/mood" element={<MoodPage />} />
              <Route path="/goals" element={<GoalsPage />} />
              <Route path="/goals/:goalId" element={<GoalDetailsPage />} />
              <Route path="/statistics" element={<StatisticsPage />} />
            </Route>
          </Routes>
        </HashRouter>
      </AntdApp>
    </ConfigProvider>
  );
}

export default App;
