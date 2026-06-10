import { useState } from "react";
import Sidebar from "./Sidebar";
import TopBar from "./Header";

const Layout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className='layout'>
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      <div className={`main ${collapsed ? "collapsed" : ""}`}>
        <TopBar />

        <div className='content'>{children}</div>
      </div>
    </div>
  );
};

export default Layout;
