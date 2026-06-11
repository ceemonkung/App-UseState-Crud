import React, { useState } from 'react';

function FoodOrderApp() {
  // --- การประกาศ useState ---
  const [orders, setOrders] = useState([]); 
  const [name, setName] = useState(""); 
  const [price, setPrice] = useState(""); 
  const [editId, setEditId] = useState(null); 

  // --- ฟังก์ชันสำหรับจัดการ Form (Create & Update) ---
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // ตรวจสอบว่ากรอกข้อมูลครบหรือไม่
    if (!name || !price) return;

    if (editId !== null) {
      // UPDATE: ถ้ามี editId แสดงว่ากำลังแก้ไขรายการเดิม
      const updatedOrders = orders.map((order) =>
        order.id === editId ? { ...order, name: name, price: price } : order
      );
      setOrders(updatedOrders);
      setEditId(null); // ล้างสถานะการแก้ไขกลับเป็นปกติ
    } else {
      // CREATE: ถ้า editId เป็น null แสดงว่ากำลังเพิ่มรายการใหม่
      const newOrder = {
        id: Date.now(), // สร้าง ID จำลองด้วยเวลาปัจจุบัน
        name: name,
        price: price
      };
      setOrders([...orders, newOrder]);
    }
    
    // ล้างค่าในช่องกรอกข้อมูลหลังบันทึกเสร็จ
    setName("");
    setPrice("");
  };

  // --- ฟังก์ชันเตรียมข้อมูลสำหรับแก้ไข (เตรียม Update) ---
  const handleEdit = (order) => {
    setEditId(order.id);
    setName(order.name);
    setPrice(order.price);
  };

  // --- ฟังก์ชันสำหรับลบข้อมูล (Delete) ---
  const handleDelete = (id) => {
    const remainingOrders = orders.filter((order) => order.id !== id);
    setOrders(remainingOrders);
  };

  // --- ส่วนแสดงผล (Read) ---
  return (
    <div>
      <h1>ระบบสั่งอาหาร (CRUD)</h1>
      
      <form onSubmit={handleSubmit}>
        <label>
          ชื่ออาหาร:
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
          />
        </label>
        <br />
        <label>
          ราคา:
          <input 
            type="number" 
            value={price} 
            onChange={(e) => setPrice(e.target.value)} 
          />
        </label>
        <br />
        <button type="submit">
          {editId !== null ? "บันทึกการแก้ไข" : "เพิ่มรายการสั่งซื้อ"}
        </button>
      </form>

      <hr />

      <h2>รายการอาหารที่สั่ง</h2>
      <ul>
        {orders.map((order) => (
          <li key={order.id}>
            {order.name} - ราคา {order.price} บาท
            <button onClick={() => handleEdit(order)}>แก้ไข</button>
            <button onClick={() => handleDelete(order.id)}>ลบ</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FoodOrderApp;