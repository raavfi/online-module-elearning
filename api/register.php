<?php
require_once 'config.php';

// Handle registration request
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    // Validate input
    if (!isset($input['name']) || !isset($input['email']) || !isset($input['password'])) {
        jsonResponse(false, 'Semua field harus diisi', null, 400);
    }
    
    $name = trim($input['name']);
    $email = trim($input['email']);
    $password = trim($input['password']);
    
    // Validasi email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        jsonResponse(false, 'Format email tidak valid', null, 400);
    }
    
    // Validasi password minimal 6 karakter
    if (strlen($password) < 6) {
        jsonResponse(false, 'Password minimal 6 karakter', null, 400);
    }
    
    try {
        $conn = getConnection();
        
        // Cek email sudah terdaftar
        $stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
        $stmt->bind_param("s", $email);
        $stmt->execute();
        
        $result = $stmt->get_result();
        if ($result->num_rows > 0) {
            jsonResponse(false, 'Email sudah terdaftar', null, 409);
        }
        
        // Insert new user
        $role = 'student'; // Always student
        $stmt = $conn->prepare("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)");
        $stmt->bind_param("ssss", $name, $email, $password, $role);
        
        if ($stmt->execute()) {
            jsonResponse(true, 'Registrasi berhasil, silakan login', null, 201);
        } else {
            jsonResponse(false, 'Gagal mendaftar', null, 500);
        }
        
    } catch (Exception $e) {
        jsonResponse(false, 'Terjadi kesalahan: ' . $e->getMessage(), null, 500);
    }
} else {
    jsonResponse(false, 'Method tidak diizinkan', null, 405);
}
?>