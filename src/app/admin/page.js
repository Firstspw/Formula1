 "use client";

import React, { useEffect, useState } from "react";
import swal from "sweetalert2";
import "./page.css";

const API_URL = "https://6a7e6ea23183f5fd884a12df.mockapi.io/product";

export default function Register() {
  const [form, setForm] = useState({
    txt_name: "",
    txt_price: "",
    txt_description: "",
    txt_quantity: "",
  });
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // โหลดรายการสินค้าตอนเปิดหน้า
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("โหลดรายการสินค้าไม่สำเร็จ:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isFormIncomplete =
      !form.txt_name ||
      !form.txt_price ||
      !form.txt_description ||
      !form.txt_quantity;

    if (isFormIncomplete) {
      await swal.fire({
        icon: "warning",
        title: "ข้อมูลไม่ครบ",
        text: "กรุณากรอกข้อมูลให้ครบทุกช่อง",
        confirmButtonText: "ตกลง",
        confirmButtonColor: "#e0e546",
      });
      return;
    }

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.txt_name,
          price: form.txt_price,
          description: form.txt_description,
          quantity: form.txt_quantity,
        }),
      });

      const result = await res.json().catch(() => ({}));

      if (res.status === 201) {
        await swal.fire({
          icon: "success",
          title: "บันทึกข้อมูลสำเร็จ",
          text: "บันทึกข้อมูลสินค้าเรียบร้อยแล้ว",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#4f46e5",
        });

        setForm({
          txt_name: "",
          txt_price: "",
          txt_description: "",
          txt_quantity: "",
        });

        // โหลดรายการสินค้าใหม่เพื่ออัปเดตหน้าจอ
        fetchProducts();
        return;
      }

      if (res.status === 400) {
        await swal.fire({
          icon: "warning",
          title: "ข้อมูลไม่ถูกต้อง",
          text: result.message || "กรุณาตรวจสอบข้อมูลที่ส่ง",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#e0e546",
        });
        return;
      }

      if (res.status === 500) {
        await swal.fire({
          icon: "error",
          title: "เกิดข้อผิดพลาดจากเซิร์ฟเวอร์",
          text: result.message || "เซิร์ฟเวอร์มีปัญหา กรุณาลองใหม่อีกครั้ง",
          confirmButtonText: "ตกลง",
          confirmButtonColor: "#e54646",
        });
        return;
      }
    } catch (error) {
      await swal.fire({
        icon: "warning",
        title: "เกิดข้อผิดพลาดของเครือข่าย",
        text: "ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้ กรุณาตรวจสอบอินเทอร์เน็ต แล้วลองใหม่อีกครั้ง",
        confirmButtonText: "ตกลง",
        confirmButtonColor: "#e54646",
      });
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>📦 ระบบเพิ่มสินค้า</h1>
      </div>

      <div className="content">
        {/* ฟอร์มรับข้อมูล */}
        <form onSubmit={handleSubmit} className="form">
          <div className="form-section">
            <h2>เพิ่มสินค้าใหม่</h2>
            <div className="form-group">
              <label htmlFor="name">ชื่อสินค้า *</label>
              <input
                type="text"
                id="name"
                name="txt_name"
                value={form.txt_name}
                onChange={handleChange}
                placeholder="เช่น แล็ปท็อป"
                className="input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="price">ราคา (บาท) *</label>
              <input
                type="number"
                id="price"
                name="txt_price"
                value={form.txt_price}
                onChange={handleChange}
                placeholder="เช่น 15000"
                className="input"
                step="0.01"
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">รายละเอียด *</label>
              <textarea
                id="description"
                name="txt_description"
                value={form.txt_description}
                onChange={handleChange}
                placeholder="อธิบายรายละเอียดสินค้า"
                className="textarea"
                rows="4"
              />
            </div>

            <div className="form-group">
              <label htmlFor="quantity">จำนวน *</label>
              <input
                type="number"
                id="quantity"
                name="txt_quantity"
                value={form.txt_quantity}
                onChange={handleChange}
                placeholder="เช่น 10"
                className="input"
              />
            </div>

            <button type="submit" className="btn-submit">
              เพิ่มสินค้า
            </button>
          </div>
        </form>

        {/* แสดงรายการสินค้า */}
        <div className="products-section">
          <h2>สินค้าทั้งหมด ({products.length})</h2>
          {loading ? (
            <div className="empty-state">
              <p>กำลังโหลดข้อมูล...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="empty-state">
              <p>ยังไม่มีสินค้า เพิ่มสินค้าใหม่ได้เลย!</p>
            </div>
          ) : (
            <div className="products-grid">
              {products.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="card-header">
                    <h3>{product.name}</h3>
                  </div>
                  <div className="card-body">
                    <p className="price">
                      ฿{" "}
                      {parseFloat(product.price).toLocaleString("th-TH", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </p>
                    <p className="description">{product.description}</p>
                    <div className="quantity-badge">
                      จำนวน: {product.quantity} ชิ้น
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}