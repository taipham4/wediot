-- Tạo database
CREATE DATABASE DATA_MOTION_REAL;
GO
USE DATA_MOTION_REAL;
GO

-- Tạo bảng lưu dữ liệu cảm biến chuyển động thực tế
CREATE TABLE MotionData (
    STT INT IDENTITY(1,1) PRIMARY KEY,           -- Số thứ tự tự tăng
    NgayGhi DATE DEFAULT CAST(GETDATE() AS DATE),-- Ngày ghi (tự động)
    GioPhutGiay TIME DEFAULT CAST(GETDATE() AS TIME), -- Giờ ghi (tự động)
    TrangThai BIT                                -- 1 = có chuyển động, 0 = không
);
GO

-- Kiểm tra dữ liệu được ghi từ Node.js
SELECT * FROM MotionData;
GO
