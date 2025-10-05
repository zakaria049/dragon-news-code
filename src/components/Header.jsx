import React from "react";
import logo from "../assets/logo.png";
import { format } from "date-fns";

const Header = () => {
    return <div className="flex items-center jusify-center flex-col gap-3">
        <img className="w-[400px] mx-auto " src={logo} alt="" />
        <p className="text-accent">Journalism Without Fear or Favour</p>
        {/* <p>Sunday, Novmeber 27, 2025</p> */}
        <p className="text-semibold text-accent">{format(new Date(),"EEEE, MMMM MM, uuuu")}</p>
    </div>;
};

export default Header;