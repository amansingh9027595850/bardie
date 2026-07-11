<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/../vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

define('SMTP_HOST',     'smtp.hostinger.com');
define('SMTP_PORT',     465);
define('SMTP_USERNAME', 'web@barbieeglamsalonandacademy.com');
define('SMTP_PASSWORD', '3aT9g*zvQ:Ml');
define('SMTP_FROM',     'web@barbieeglamsalonandacademy.com');
define('SMTP_FROM_NAME','PRIARA SCHOOL OF BEAUTY AND SALON');
define('MAIL_TO',       'barbieedollsalon@gmail.com');
define('DB_PATH',       __DIR__ . '/../data/inquiries.db');

function getDb(): PDO {
    $dir = dirname(DB_PATH);
    if (!is_dir($dir)) {
        mkdir($dir, 0755, true);
    }
    $pdo = new PDO('sqlite:' . DB_PATH);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->exec("
        CREATE TABLE IF NOT EXISTS inquiries (
            id             INTEGER PRIMARY KEY AUTOINCREMENT,
            name           TEXT NOT NULL,
            phone          TEXT NOT NULL,
            email          TEXT,
            service        TEXT,
            preferred_time TEXT,
            message        TEXT,
            mail_sent      INTEGER NOT NULL DEFAULT 0,
            created_at     TEXT NOT NULL DEFAULT (datetime('now','localtime'))
        )
    ");
    return $pdo;
}

function logInquiry(PDO $pdo, array $d, bool $mailSent): void {
    $stmt = $pdo->prepare("
        INSERT INTO inquiries (name, phone, email, service, preferred_time, message, mail_sent)
        VALUES (:name, :phone, :email, :service, :preferred_time, :message, :mail_sent)
    ");
    $stmt->execute([
        ':name'           => $d['name'],
        ':phone'          => $d['phone'],
        ':email'          => $d['email'],
        ':service'        => $d['service'],
        ':preferred_time' => $d['preferredTime'],
        ':message'        => $d['message'],
        ':mail_sent'      => $mailSent ? 1 : 0,
    ]);
}

function sendMail(array $d): bool {
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host       = SMTP_HOST;
    $mail->SMTPAuth   = true;
    $mail->Username   = SMTP_USERNAME;
    $mail->Password   = SMTP_PASSWORD;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $mail->Port       = SMTP_PORT;
    $mail->setFrom(SMTP_FROM, SMTP_FROM_NAME);
    $mail->addAddress(MAIL_TO);
    if (!empty($d['email'])) {
        $mail->addReplyTo($d['email'], $d['name']);
    }
    $mail->isHTML(true);
    $mail->CharSet = 'UTF-8';
    $mail->Subject = 'New Booking from ' . $d['name'];

    $rows = [
        'Name'           => htmlspecialchars($d['name']),
        'Phone'          => htmlspecialchars($d['phone']),
        'Email'          => htmlspecialchars($d['email'] ?: 'N/A'),
        'Service'        => htmlspecialchars($d['service'] ?: 'N/A'),
        'Preferred Time' => htmlspecialchars($d['preferredTime'] ?: 'N/A'),
        'Message'        => nl2br(htmlspecialchars($d['message'] ?: 'N/A')),
    ];

    $body = '<html><body style="font-family:Arial,sans-serif;color:#333;font-size:14px">';
    $body .= '<h3 style="color:#e91e8c;margin-bottom:16px">New Booking Request</h3>';
    $body .= '<table cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%">';
    foreach ($rows as $label => $value) {
        $body .= '<tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;width:140px;background:#f9f9f9">' . $label . '</td>'
               . '<td style="padding:8px;border:1px solid #ddd">' . $value . '</td></tr>';
    }
    $body .= '</table></body></html>';

    $mail->Body    = $body;
    $mail->AltBody = implode("\n", array_map(
        fn($k, $v) => "$k: " . strip_tags($v),
        array_keys($rows), $rows
    ));
    $mail->send();
    return true;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => 'Invalid request method.']);
    exit();
}

$data = json_decode(file_get_contents('php://input'), true);

if (json_last_error() !== JSON_ERROR_NONE) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Invalid JSON data.']);
    exit();
}

$sanitized = [
    'name'          => trim(htmlspecialchars($data['name']          ?? '', ENT_QUOTES, 'UTF-8')),
    'email'         => trim(filter_var($data['email']               ?? '', FILTER_SANITIZE_EMAIL)),
    'phone'         => trim(htmlspecialchars($data['phone']         ?? '', ENT_QUOTES, 'UTF-8')),
    'service'       => trim(htmlspecialchars($data['service']       ?? '', ENT_QUOTES, 'UTF-8')),
    'message'       => trim(htmlspecialchars($data['message']       ?? '', ENT_QUOTES, 'UTF-8')),
    'preferredTime' => trim(htmlspecialchars($data['preferredTime'] ?? '', ENT_QUOTES, 'UTF-8')),
];

if (empty($sanitized['name']) || empty($sanitized['phone'])) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Name and phone number are required.']);
    exit();
}

$pdo      = getDb();
$mailSent = false;

try {
    $mailSent = sendMail($sanitized);
} catch (Exception $e) {
    // mail failed, still log the inquiry
}

logInquiry($pdo, $sanitized, $mailSent);

if ($mailSent) {
    http_response_code(200);
    echo json_encode(['status' => 'success', 'message' => 'Message sent successfully!']);
} else {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'There was an issue sending your message. Please try again later.']);
}
?>