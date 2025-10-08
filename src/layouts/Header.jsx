import { Layout } from "antd";
const { Header: AntdHeader } = Layout;
import mapLogo from "../assets/maps.svg";
import "../styles/Header.css";
import AutocompleteSearch from "../components/AutocompleteSearch";

const brandStyle = {
  display: "flex",
  alignItems: "center",
};

const Header = () => {
  return (
    <AntdHeader className="header">
      <div style={brandStyle}>
        <a
          className="brand-logo"
          href="https://developers.google.com/maps/documentation/places/web-service/overview"
          target="_blank"
          rel="noreferrer"
        >
          <img
            src={mapLogo}
            style={{ width: "2.5em" }}
            className="logo"
            alt="Vite logo"
          />
        </a>
        <h1 className="brand">Google Places</h1>
      </div>

      <AutocompleteSearch />

      <div className="slogan">Search around the world</div>
    </AntdHeader>
  );
};

export default Header;
