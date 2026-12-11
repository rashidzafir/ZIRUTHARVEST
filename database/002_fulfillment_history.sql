CREATE TABLE IF NOT EXISTS fulfillment_history (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  order_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  admin_user_id INT UNSIGNED,
  previous_status ENUM('unfulfilled','processing','shipped','delivered') NOT NULL,
  next_status ENUM('unfulfilled','processing','shipped','delivered') NOT NULL,
  changed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (admin_user_id) REFERENCES admin_users(id) ON DELETE SET NULL,
  INDEX (order_id, changed_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
