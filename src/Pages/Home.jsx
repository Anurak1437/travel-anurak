import React from "react";
import MainLayout from "../Template/MainLayout";

const Home = () => {
  return (
    <MainLayout>
     <h1 className="text-xl font-bold m-5 ">
        Welcome to Blue Horizon Travel
        <hr />
        <div className="w-full h-full overflow-hidden">
            <img src="/images/blue-horizon.png" alt="Image" className="w-500 h-250 object-cover p-8"/>
        </div>
     
     </h1>
    </MainLayout>
  );
};

export default Home;
