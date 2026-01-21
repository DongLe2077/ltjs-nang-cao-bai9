import React from 'react';

const Register = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div
      style={{
        margin: 0,
        padding: 0,
        minHeight: '100vh',
        fontFamily: "'Poppins', sans-serif",
        background: '#f8f9fc',
        display: 'grid',
        placeItems: 'center',
        padding: '40px 20px',
      }}
    >
      <div
        style={{
          minWidth: '480px',
          background: '#ffffff',
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 15px 45px rgba(0, 0, 0, 0.08)',
          overflow: 'hidden',
          padding: '40px 32px',
        }}
      >
        <h2
          style={{
            fontSize: '1.85rem',
            fontWeight: 700,
            textAlign: 'center',
            textTransform: 'uppercase',
            margin: '0 0 8px 0',
            background: 'linear-gradient(90deg, #6366f1, #8b5cf6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Đăng ký hồ sơ
        </h2>
        <p
          style={{
            color: '#64748b',
            textAlign: 'center',
            fontSize: '0.9rem',
            margin: '0 0 32px 0',
          }}
        >
          Vui lòng điền đầy đủ thông tin
        </p>

        <form onSubmit={handleSubmit}>
          {/* Họ & Tên */}
          <div style={{ position: 'relative', marginBottom: '24px' }}>
            <input
              type="text"
              id="fullname"
              placeholder=" "
              required
              style={{
                width: '100%',
                padding: '13px 16px',
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
                borderRadius: '5px',
                fontSize: '0.95rem',
                outline: 'none',
                transition: 'all 0.3s ease',
                color: '#1e293b',
              }}
            />
            <label
              htmlFor="fullname"
              style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#94a3b8',
                pointerEvents: 'none',
                transition: 'all 0.35s ease',
                fontSize: '0.95rem',
              }}
            >
              Họ & Tên
            </label>
          </div>

          {/* Email */}
          <div style={{ position: 'relative', marginBottom: '24px' }}>
            <input
              type="email"
              id="email"
              placeholder=" "
              required
              style={{
                width: '100%',
                padding: '13px 16px',
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
                borderRadius: '5px',
                fontSize: '0.95rem',
                outline: 'none',
                transition: 'all 0.3s ease',
                color: '#1e293b',
              }}
            />
            <label
              htmlFor="email"
              style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#94a3b8',
                pointerEvents: 'none',
                transition: 'all 0.35s ease',
                fontSize: '0.95rem',
              }}
            >
              Email
            </label>
          </div>

          {/* Số điện thoại */}
          <div style={{ position: 'relative', marginBottom: '24px' }}>
            <input
              type="tel"
              id="phone"
              placeholder=" "
              pattern="[0-9]{10}"
              required
              style={{
                width: '100%',
                padding: '13px 16px',
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
                borderRadius: '5px',
                fontSize: '0.95rem',
                outline: 'none',
                transition: 'all 0.3s ease',
                color: '#1e293b',
              }}
            />
            <label
              htmlFor="phone"
              style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#94a3b8',
                pointerEvents: 'none',
                transition: 'all 0.35s ease',
                fontSize: '0.95rem',
              }}
            >
              Số điện thoại
            </label>
          </div>

          {/* Ngày sinh */}
          <div style={{ position: 'relative', marginBottom: '24px' }}>
            <input
              type="date"
              id="birthday"
              required
              style={{
                width: '100%',
                padding: '13px 16px',
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
                borderRadius: '5px',
                fontSize: '0.95rem',
                outline: 'none',
                transition: 'all 0.3s ease',
                color: '#1e293b',
              }}
            />
            <label
              htmlFor="birthday"
              style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#94a3b8',
                pointerEvents: 'none',
                transition: 'all 0.35s ease',
                fontSize: '0.95rem',
                background: '#f8fafc',
                padding: '0 4px',
              }}
            >
              Ngày sinh
            </label>
          </div>

          {/* Giới tính */}
          <div style={{ marginBottom: '24px' }}>
            <select
              id="gender"
              required
              style={{
                width: '100%',
                padding: '13px 16px',
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
                borderRadius: '5px',
                fontSize: '0.95rem',
                outline: 'none',
                color: '#1e293b',
                appearance: 'none',
                backgroundImage:
                  "url('data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 width=%2724%27 height=%2724%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%2394a3b8%27 stroke-width=%272%27><polyline points=%276 9 12 15 18 9%27></polyline></svg>')",
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 16px center',
                backgroundSize: '16px',
              }}
            >
              <option value="" disabled selected>
                Giới tính
              </option>
              <option value="male">Nam</option>
              <option value="female">Nữ</option>
              <option value="other">Khác</option>
            </select>
          </div>

          {/* Thành phố */}
          <div style={{ position: 'relative', marginBottom: '24px' }}>
            <input
              type="text"
              id="city"
              placeholder=" "
              required
              style={{
                width: '100%',
                padding: '13px 16px',
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
                borderRadius: '5px',
                fontSize: '0.95rem',
                outline: 'none',
                transition: 'all 0.3s ease',
                color: '#1e293b',
              }}
            />
            <label
              htmlFor="city"
              style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#94a3b8',
                pointerEvents: 'none',
                transition: 'all 0.35s ease',
                fontSize: '0.95rem',
              }}
            >
              Thành phố
            </label>
          </div>

          {/* Mật khẩu */}
          <div style={{ position: 'relative', marginBottom: '24px' }}>
            <input
              type="password"
              id="password"
              placeholder=" "
              required
              minLength="6"
              style={{
                width: '100%',
                padding: '13px 16px',
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
                borderRadius: '5px',
                fontSize: '0.95rem',
                outline: 'none',
                transition: 'all 0.3s ease',
                color: '#1e293b',
              }}
            />
            <label
              htmlFor="password"
              style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#94a3b8',
                pointerEvents: 'none',
                transition: 'all 0.35s ease',
                fontSize: '0.95rem',
              }}
            >
              Mật khẩu
            </label>
          </div>

          {/* Upload ảnh đại diện */}
          <div style={{ marginBottom: '24px' }}>
            <label
              htmlFor="avatar"
              style={{
                display: 'block',
                color: '#64748b',
                fontSize: '0.9rem',
                marginBottom: '8px',
              }}
            >
              Ảnh đại diện (tùy chọn)
            </label>
            <input
              type="file"
              id="avatar"
              accept="image/*"
              style={{
                width: '100%',
                padding: '10px',
                background: '#f8fafc',
                border: '1px solid #cbd5e1',
                borderRadius: '5px',
                fontSize: '0.9rem',
                color: '#1e293b',
              }}
            />
          </div>

          {/* Checkbox */}
          <div
            style={{
              marginBottom: '28px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <input
              type="checkbox"
              id="agree"
              required
              style={{ width: '18px', height: '18px', accentColor: '#6366f1' }}
            />
            <label
              htmlFor="agree"
              style={{
                lineHeight: '1.5rem',
                color: '#6366f1',
                fontSize: '0.88rem',
              }}
            >
              Tôi đồng ý với
            </label>
          </div>

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '13px',
              background: 'linear-gradient(90deg, #6366f1, #8b5cf6)',
              border: 'none',
              borderRadius: '5px',
              color: 'white',
              fontSize: '1rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.35s ease',
              boxShadow: '0 6px 20px rgba(99, 102, 241, 0.2)',
            }}
          >
            Tạo hồ sơ
          </button>
          <p
            style={{
              textAlign: 'center',
              color: '#64748b',
              fontSize: '0.9rem',
              marginTop: '24px',
            }}
          >
            Bạn đã có tài khoản?{' '}
            <a
              href="/login"
              style={{
                color: '#6366f1',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              Đăng nhập ngay
            </a>
          </p>
        </form>
      </div>

      <style>{`
        * {
          box-sizing: border-box;
        }
        input:focus,
        select:focus {
          border-color: #6366f1 !important;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.12) !important;
          background: #f1f5f9 !important;
        }

        input:focus + label,
        input:not(:placeholder-shown) + label {
          top: -10px !important;
          left: 12px !important;
          font-size: 0.75rem !important;
          padding: 0 6px !important;
          background: #6366f1 !important;
          color: white !important;
          border-radius: 6px !important;
        }

        button:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(99, 102, 241, 0.3) !important;
        }

        a:hover {
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
};

export default Register;