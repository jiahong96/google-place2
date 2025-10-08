import { Layout } from "antd";
import "./App.css";
import Header from "./layouts/Header";
import Map from "./components/Map";
const { Content } = Layout;
import { Provider } from "react-redux";
import { store } from "./store/store";

const layoutStyle = {
  display: "flex",
  flexDirection: "column",
};
const contentStyle = {
  flexGrow: 1,
  backgroundColor: "#fff",
};

function App() {
  return (
    <Provider store={store}>
      <Layout style={layoutStyle}>
        <Header />
        <Content style={contentStyle}>
          <Map />
        </Content>
      </Layout>
    </Provider>
  );
}

export default App;
