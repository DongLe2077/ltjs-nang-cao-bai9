import React from 'react';

const ForgotPassword = () => {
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
          Quên mật khẩu
        </h2>
        <p
          style={{
            color: '#64748b',
            textAlign: 'center',
            fontSize: '0.9rem',
            margin: '0 0 32px 0',
            lineHeight: 1.5,
          }}
        >
          Đừng lo! Chỉ cần nhập email của bạn
          <br />
          chúng tôi sẽ gửi link đặt lại mật khẩu.
        </p>

        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div style={{ position: 'relative', marginBottom: '32px' }}>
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
              Email của bạn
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
            Gửi link đặt lại
          </button>

          <p
            style={{
              textAlign: 'center',
              color: '#64748b',
              fontSize: '0.9rem',
              marginTop: '28px',
            }}
          >
            Nhớ mật khẩu rồi?{' '}
            <a
              href="/login"
              style={{
                color: '#6366f1',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              Quay lại đăng nhập
            </a>
          </p>
        </form>
      </div>

      <style>{`
        input:focus {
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
        * {
          box-sizing: border-box;
        }
      `}</style>
    </div>
  );
};

export default ForgotPassword;