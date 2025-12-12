import { Layout, Menu } from "antd";
import {
  HomeOutlined,
  UserOutlined,
  SettingOutlined,
} from "@ant-design/icons";

import "antd/dist/reset.css"; // AntD 樣式（一定要加）
import "./App.css";

const { Header, Sider, Content } = Layout;

function App() {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* 左側選單 */}
      <Sider breakpoint="lg" collapsedWidth="0">
        <div className="logo" style={{ 
          height: 32, 
          margin: 16, 
          background: "rgba(255,255,255,0.3)" 
        }} />
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={["1"]}
          items={[
            { key: "1", icon: <HomeOutlined />, label: "首頁" },
            { key: "2", icon: <UserOutlined />, label: "使用者管理" },
            { key: "3", icon: <SettingOutlined />, label: "設定" },
          ]}
        />
      </Sider>

      {/* 右側內容區 */}
      <Layout>
        <Header
          style={{
            background: "#fff",
            padding: 0,
            paddingLeft: 20,
            fontSize: 20,
            fontWeight: "bold",
          }}
        >
          雲端遊戲存檔系統
        </Header>

        <Content style={{ margin: "24px 16px", padding: 24, background: "#fff" }}>
          <h1>主內容區（Content）</h1>
          <p>你以後的功能頁面（表格、表單、圖表）都會顯示在這裡。</p>
        </Content>
      </Layout>
    </Layout>
  );
}

export default App;
