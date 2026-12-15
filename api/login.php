<?php
require_once 'config.php';

// Handle login request
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    // Validate input
    if (!isset($input['email']) || !isset($input['password'])) {
        jsonResponse(false, 'Email dan password harus diisi', null, 400);
    }
    
    $email = trim($input['email']);
    $password = trim($input['password']);
    
    // Validate format
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        jsonResponse(false, 'Format email tidak valid', null, 400);
    }
    
    try {
        $conn = getConnection();
        
        // Get user by email
        $stmt = $conn->prepare("SELECT id, name, email, password, role FROM users WHERE email = ?");
        $stmt->bind_param("s", $email);
        $stmt->execute();
        
        $result = $stmt->get_result();
        $user = $result->fetch_assoc();
        
        if (!$user) {
            jsonResponse(false, 'Email atau password salah', null, 401);
        }
        
        // Verify password
        // For demo: plain text password (later use password_hash/password_verify)
        if ($user['password'] !== $password) {
            jsonResponse(false, 'Email atau password salah', null, 401);
        }
        
        // Generate simple token (base64 encoded user data)
        $token = base64_encode(json_encode([
            'user_id' => $user['id'],
            'email' => $user['email'],
            'role' => $user['role']
        ]));
        
        // Return user data and token
        jsonResponse(true, 'Login berhasil', [
            'user_id' => $user['id'],
            'name' => $user['name'],
            'email' => $user['email'],
            'role' => $user['role'],
            'token' => $token
        ]);
        
    } catch (Exception $e) {
        jsonResponse(false, 'Terjadi kesalahan: ' . $e->getMessage(), null, 500);
    }
} else {
    jsonResponse(false, 'Method tidak diizinkan', null, 405);
}
?>