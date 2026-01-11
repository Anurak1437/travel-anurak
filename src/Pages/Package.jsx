import React from "react";
import MainLayout from "../Template/MainLayout";

const Package = () => {
  const packages = [
    {
      title: "ทะเลกระบี่-หมู่เกาะพีพี",
      duration: 3,
      price: 4900,
      image: "1.png",
    },
    {
      title: "ดอยอินทนนท์-เชียงใหม่",
      duration: 4,
      price: 6500,
      image: "2.png",
    },
    { title: "โตเกียว-ฟูจิ", duration: 5, price: 32900, image: "3.png" },
    {
      title: "เที่ยวโซลตามรอยซีรีส์ดัง",
      duration: 4,
      price: 21500,
      image: "4.png",
    },
  ];
  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          หลักสูตรที่เปิดสอน
        </h2>

        <div className="grid gap-6 sm:grid-2 lg:grid-3">
          {packages.map((p, index) => (
            <div
              key={index}
              className="border border-blue-500 rounded-xl p-6 shadow-md hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {p.title}
              </h3>

              <p className="flex item-center">
                <img src={`/images/${p.image}`} alt={p.title} />
              </p>

              <p className="text-gray-600 mb-1">
                ⏱ Duration: {p.duration} days
              </p>

              <p className="text-gray-700 font-medium">
                💰 Price: {p.price} บาท
              </p>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default Package;
