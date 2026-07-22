-- ─────────────────────────────────────────────
-- LifeLink Database Schema
-- ─────────────────────────────────────────────

CREATE DATABASE IF NOT EXISTS lifelink_db;
USE lifelink_db;

-- Roles table (ADMIN, DONOR, HOSPITAL, RECEIVER)
CREATE TABLE roles (
    id   BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE
);

-- Users table
CREATE TABLE users (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    name         VARCHAR(100) NOT NULL,
    email        VARCHAR(150) NOT NULL UNIQUE,
    password     VARCHAR(255) NOT NULL,
    phone        VARCHAR(20),
    role_id      BIGINT NOT NULL,
    is_active    BOOLEAN DEFAULT TRUE,
    is_verified  BOOLEAN DEFAULT FALSE,
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_user_role FOREIGN KEY (role_id) REFERENCES roles(id)
);

-- Donors
CREATE TABLE donors (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id         BIGINT NOT NULL UNIQUE,
    blood_group     ENUM('A+','A-','B+','B-','AB+','AB-','O+','O-') NOT NULL,
    date_of_birth   DATE NOT NULL,
    gender          ENUM('MALE','FEMALE','OTHER') NOT NULL,
    address         VARCHAR(255),
    city            VARCHAR(100),
    state           VARCHAR(100),
    is_available    BOOLEAN DEFAULT TRUE,
    last_donation   DATE,
    medical_notes   TEXT,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_donor_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Hospitals / blood banks
CREATE TABLE hospitals (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id         BIGINT NOT NULL UNIQUE,
    hospital_name   VARCHAR(200) NOT NULL,
    license_number  VARCHAR(100) UNIQUE,
    address         VARCHAR(255),
    city            VARCHAR(100),
    state           VARCHAR(100),
    is_verified     BOOLEAN DEFAULT FALSE,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_hospital_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Blood inventory per hospital
CREATE TABLE blood_inventory (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    hospital_id  BIGINT NOT NULL,
    blood_group  ENUM('A+','A-','B+','B-','AB+','AB-','O+','O-') NOT NULL,
    units        INT NOT NULL DEFAULT 0,
    expiry_date  DATE,
    updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_inventory_hospital FOREIGN KEY (hospital_id) REFERENCES hospitals(id)
);

-- Blood requests
CREATE TABLE blood_requests (
    id            BIGINT AUTO_INCREMENT PRIMARY KEY,
    requester_id  BIGINT NOT NULL,
    hospital_id   BIGINT,
    blood_group   ENUM('A+','A-','B+','B-','AB+','AB-','O+','O-') NOT NULL,
    units_needed  INT NOT NULL,
    urgency       ENUM('NORMAL','URGENT','EMERGENCY') DEFAULT 'NORMAL',
    status        ENUM('PENDING','APPROVED','REJECTED','FULFILLED') DEFAULT 'PENDING',
    notes         TEXT,
    requested_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_request_user     FOREIGN KEY (requester_id) REFERENCES users(id),
    CONSTRAINT fk_request_hospital FOREIGN KEY (hospital_id)  REFERENCES hospitals(id)
);

-- Donation records
CREATE TABLE donations (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    donor_id     BIGINT NOT NULL,
    hospital_id  BIGINT NOT NULL,
    blood_group  ENUM('A+','A-','B+','B-','AB+','AB-','O+','O-') NOT NULL,
    units        INT DEFAULT 1,
    donated_at   DATE NOT NULL,
    notes        TEXT,
    CONSTRAINT fk_donation_donor    FOREIGN KEY (donor_id)    REFERENCES donors(id),
    CONSTRAINT fk_donation_hospital FOREIGN KEY (hospital_id) REFERENCES hospitals(id)
);

-- Appointments
CREATE TABLE appointments (
    id             BIGINT AUTO_INCREMENT PRIMARY KEY,
    donor_id       BIGINT NOT NULL,
    hospital_id    BIGINT NOT NULL,
    scheduled_date DATE NOT NULL,
    scheduled_time TIME NOT NULL,
    status         ENUM('BOOKED','COMPLETED','CANCELLED','RESCHEDULED') DEFAULT 'BOOKED',
    notes          TEXT,
    created_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_appt_donor    FOREIGN KEY (donor_id)    REFERENCES donors(id),
    CONSTRAINT fk_appt_hospital FOREIGN KEY (hospital_id) REFERENCES hospitals(id)
);

-- Notifications
CREATE TABLE notifications (
    id         BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id    BIGINT NOT NULL,
    title      VARCHAR(200) NOT NULL,
    message    TEXT NOT NULL,
    is_read    BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_notif_user FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Chatbot messages
CREATE TABLE chatbot_messages (
    id         BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id    BIGINT,
    message    TEXT NOT NULL,
    response   TEXT NOT NULL,
    intent     VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- OTP verification
CREATE TABLE otp_verifications (
    id         BIGINT AUTO_INCREMENT PRIMARY KEY,
    email      VARCHAR(150) NOT NULL,
    otp        VARCHAR(10)  NOT NULL,
    expires_at TIMESTAMP    NOT NULL,
    is_used    BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Audit logs
CREATE TABLE audit_logs (
    id         BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id    BIGINT,
    action     VARCHAR(200) NOT NULL,
    entity     VARCHAR(100),
    entity_id  BIGINT,
    details    TEXT,
    ip_address VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Feedback
CREATE TABLE feedback (
    id         BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id    BIGINT,
    rating     INT CHECK (rating BETWEEN 1 AND 5),
    comment    TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_users_email          ON users(email);
CREATE INDEX idx_donor_blood_group    ON donors(blood_group);
CREATE INDEX idx_donor_city           ON donors(city);
CREATE INDEX idx_inventory_hospital   ON blood_inventory(hospital_id, blood_group);
CREATE INDEX idx_request_status       ON blood_requests(status, blood_group);
CREATE INDEX idx_audit_user           ON audit_logs(user_id, created_at);

-- Seed roles
INSERT INTO roles (name) VALUES ('ADMIN'), ('DONOR'), ('HOSPITAL'), ('RECEIVER');

-- Seed admin user (password = Admin@123 bcrypt-encoded)
INSERT INTO users (name, email, password, role_id, is_active, is_verified)
VALUES ('Super Admin', 'admin@lifelink.com',
        '$2a$12$eImiTXuWVxfM37uY4JANjQ==.placeholder', -- replace with real bcrypt
        1, TRUE, TRUE);