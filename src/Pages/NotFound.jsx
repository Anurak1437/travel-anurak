import React from "react";
import { Link } from "react-router-dom";
import MainLayout from "../Template/MainLayout";

const NotFound = () => {
  return (
    <MainLayout>
      <div className="flex flex-col items-center text-center">
        <h1 className="text-3xl font-bold text-gray-800 mt-6">
          ไม่พบหน้าที่ต้องการ
        </h1>

        <hr className="w-1/2 my-4 border-gray-300" />

        <p className="text-gray-600 mb-4">กรุณาตรวจสอบ URL ใหม่อีกครั้ง</p>

        <div className="w-100 overflow-hidden">
          <img
            src="/images/page-notfound.jpg"
            alt="Not Found"
            className="w-full h-full object-cover"
          />
        </div>
    <br />
        <Link
          to="/"
          className="mb-6 inline-block bg-blue-500 text-white px-6 py-2 rounded-lg
                     hover:bg-gray-500 transition"
        >
          ⬅ กลับหน้าแรก
        </Link>
      </div>
    </MainLayout>
  );
};

export default NotFound;
