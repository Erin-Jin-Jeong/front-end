
"use client"

// import { motion } from "framer-motion"
// import { EnvironmentOutlined } from "@ant-design/icons"
// import { Row, Col } from "antd"
// import { Card } from "antd" // hoặc shadcn/ui nếu bạn xài

// export default function Footer() {
//   return (
//     <footer className="bg-black text-white py-16">
//       <div className="max-w-7xl mx-auto px-4">
//         <Row gutter={[32, 32]}>
//           {/* Left Column */}
//           <Col xs={24} md={12}>
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6 }}
//             >
//               <h3 className="text-2xl font-bold mb-4">Mr. Jin Wine Store</h3>
//               <p className="text-gray-400">
//                 Địa chỉ: <span className="font-semibold">221B Baker Street, London</span>
//               </p>
//               <p className="text-gray-400">Hotline: +44 20 7946 0958</p>
//               <p className="text-gray-400">Email: contact@mrjin.com</p>
//             </motion.div>
//           </Col>

//           {/* Right Column - Map */}
//           <Col xs={24} md={12}>
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, delay: 0.3 }}
//               className="mt-8 md:mt-0"
//             >
//               <Card className="rounded-xl overflow-hidden shadow-lg">
//                 <div className="h-64 w-full">
//                   <iframe
//                     title="Google Map - Mr. Jin Store"
//                     src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1985.356162810982!2d-0.15855508431586134!3d51.523766679637824!2m3!1f0!2f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761ad548f9a6bb%3A0xda558d7963a6a3e!2s221B%20Baker%20St%2C%20London%20NW1%206XE%2C%20UK!5e0!3m2!1sen!2suk!4v1635233234234!5m2!1sen!2suk"
//                     width="100%"
//                     height="100%"
//                     allowFullScreen={true}
//                     loading="lazy"
//                     className="border-0"
//                   ></iframe>
//                 </div>
//               </Card>
//             </motion.div>
//           </Col>
//         </Row>

//         {/* Copyright */}
//         <div className="text-center mt-12 text-gray-500 text-sm">
//           © {new Date().getFullYear()} Mr. Jin Wine Store. All rights reserved.
//         </div>
//       </div>
//     </footer>
//   )
// }






import { motion } from "framer-motion"


import { Layout, Row, Col, Input, Button,Card } from "antd"
import {
  FacebookOutlined,
  TwitterOutlined,
  InstagramOutlined,
  YoutubeOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
} from "@ant-design/icons"
import Link from "next/link"

const { Footer: AntFooter } = Layout

export default function Footer() {
  const quickLinks = [
    { label: "Trang chủ", href: "/" },
    { label: "Sản phẩm", href: "/products" },
    { label: "Tin tức", href: "/news" },
    { label: "Liên hệ", href: "/contact" },
    { label: "Giới thiệu", href: "/about" },
  ]

  const categories = [
    { label: "Thời trang nam", href: "/products?category=men" },
    { label: "Thời trang nữ", href: "/products?category=women" },
    { label: "Giày dép", href: "/products?category=shoes" },
    { label: "Phụ kiện", href: "/products?category=accessories" },
    { label: "Công nghệ", href: "/products?category=tech" },
  ]

  const socialLinks = [
    { icon: <FacebookOutlined />, href: "#", color: "#1877f2" },
    { icon: <TwitterOutlined />, href: "#", color: "#1da1f2" },
    { icon: <InstagramOutlined />, href: "#", color: "#e4405f" },
    { icon: <YoutubeOutlined />, href: "#", color: "#ff0000" },
  ]

  return (
       <AntFooter style={{ backgroundColor: "#f9f9f9", borderTop: "1px solid #e8e8e8", marginTop: "4rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 16px" }}>
        {/* Top Row */}
        <Row gutter={[24, 24]} style={{ paddingTop: "3rem", paddingBottom: "3rem" }}>
          {/* Company Info */}
          <Col xs={24} sm={12} md={12} lg={6}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}
            >
              <h3 style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#1890ff" }}>ShopVN</h3>
              <p style={{ color: "#3b3b3b" }}>
                Cửa hàng trực tuyến hàng đầu Việt Nam, cung cấp các sản phẩm chất lượng cao với giá cả hợp lý.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", color: "#3b3b3b" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <EnvironmentOutlined />
                  <span>123 Đường ABC, Quận 1, TP.HCM</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <PhoneOutlined />
                  <span>+84 123 456 789</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <MailOutlined />
                  <span>info@shopvn.com</span>
                </div>
              </div>
            </motion.div>
          </Col>

          {/* Quick Links + Categories */}
          <Col xs={24} sm={12} md={12} lg={6}>
            <Row gutter={[16, 16]}>
              {/* Quick Links */}
              <Col span={12}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <h4 style={{ fontSize: "1rem", fontWeight: 600 }}>Liên kết nhanh</h4>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {quickLinks.map((link, idx) => (
                      <li key={idx}>
                        <Link href={link.href} style={{ color: "#3b3b3b" }}>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </Col>

              {/* Categories */}
              <Col span={12}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <h4 style={{ fontSize: "1rem", fontWeight: 600 }}>Danh mục</h4>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {categories.map((category, idx) => (
                      <li key={idx}>
                        <Link href={category.href} style={{ color: "#3b3b3b" }}>
                          {category.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </Col>
            </Row>
          </Col>

          {/* Map */}
          <Col xs={24} sm={12} md={12} lg={6}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card style={{ borderRadius: "12px", overflow: "hidden", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
                <div style={{ width: "100%", height: "200px" }}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1985.351616281098!2d-0.15855508431586134!3d51.523766679637824!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761ad548f9a6bb%3A0xdda558d7963a6a72!2s221B%20Baker%20St%2C%20London%20NW1%206XE%2C%20UK!5e0!3m2!1sen!2suk!4v1695450792081!5m2!1sen!2suk"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                  ></iframe>
                </div>
              </Card>
            </motion.div>
          </Col>

          {/* Newsletter + Social */}
          <Col xs={24} sm={12} md={12} lg={6}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h4 style={{ fontSize: "1rem", fontWeight: 600 }}>Đăng ký nhận tin</h4>
              <p style={{ color: "#3b3b3b" }}>
                Nhận thông tin về sản phẩm mới và ưu đãi đặc biệt
              </p>
              <Input placeholder="Email của bạn" style={{ marginBottom: "0.5rem" }} />
              <Button type="primary" block>
                Đăng ký
              </Button>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "1rem" }}>
                {socialLinks.map((social, idx) => (
                  <motion.a
                    key={idx}
                    href={social.href}
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      backgroundColor: social.color,
                      color: "#fff",
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </Col>
        </Row>

        {/* Bottom Bar */}
        <motion.div
          style={{ borderTop: "1px solid #e8e8e8", padding: "1.5rem 0", textAlign: "center" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <p style={{ color: "#3b3b3b", fontSize: "0.875rem" }}>
            © 2024 ShopVN. Tất cả quyền được bảo lưu. |
            <Link href="/privacy" style={{ marginLeft: "0.25rem", marginRight: "0.25rem", color: "#1890ff" }}>Chính sách bảo mật</Link>|
            <Link href="/terms" style={{ marginLeft: "0.25rem", color: "#1890ff" }}>Điều khoản sử dụng</Link>
          </p>
        </motion.div>
      </div>
    </AntFooter>

  )
}
