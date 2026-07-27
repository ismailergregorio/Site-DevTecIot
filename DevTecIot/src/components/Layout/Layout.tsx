import "./css-Layout.css";
import SideBar from "../SideBar/SideBar";
import Header from "../Header/Header";
import { useEffect, useState } from "react";
export default function Layout({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) {
  const [menuAberto, setMenuAberto] = useState(true);
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
    
    if (width < 780) {
      setMenuAberto(!menuAberto);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="layout">
      {menuAberto && <SideBar menuAberto={menuAberto} />}

      <div className="topbar">
        <Header
          title={title}
          menuAberto={menuAberto}
          setMenuAberto={setMenuAberto}
        />
        <main>{children}</main>
      </div>
    </div>
  );
}
