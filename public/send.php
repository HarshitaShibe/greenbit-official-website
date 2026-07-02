<?php
/**
 * send.php — GreenBit contact form handler (Hostinger)
 * Place this file in public_html (same folder as your built site).
 * The React form POSTs JSON here; this sends the message to info@greenbitsolutions.in.
 *
 * Uses PHPMailer over SMTP (your own Hostinger mailbox) — far more reliable than mail().
 * Get PHPMailer: https://github.com/PHPMailer/PHPMailer/releases
 *   - Download the zip, upload the "src" folder to public_html/PHPMailer/src
 *   (or install via composer: composer require phpmailer/phpmailer)
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

// If your React app is served from the SAME domain, you don't strictly need CORS.
// During local dev (e.g. localhost:5173) you can temporarily allow it:
// header('Access-Control-Allow-Origin: *');
// header('Access-Control-Allow-Methods: POST, OPTIONS');
// header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// ── Read JSON body ────────────────────────────────────────────────────────────
$raw  = file_get_contents('php://input');
$data = json_decode($raw, true) ?: [];

$name    = trim((string)($data['name']    ?? ''));
$email   = trim((string)($data['email']   ?? ''));
$message = trim((string)($data['message'] ?? ''));
$honey   = trim((string)($data['company'] ?? '')); // honeypot

// ── Anti-spam: honeypot must be empty ──────────────────────────────────────────
if ($honey !== '') {
    // Silently pretend success so bots don't learn anything.
    echo json_encode(['success' => true]);
    exit;
}

// ── Validation ──────────────────────────────────────────────────────────────--
if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'A valid email is required.']);
    exit;
}
if ($message === '') {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Message cannot be empty.']);
    exit;
}
if (mb_strlen($message) > 250) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Message must be 250 characters or fewer.']);
    exit;
}

// ── Load PHPMailer ──────────────────────────────────────────────────────────--
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/PHPMailer/src/Exception.php';
require __DIR__ . '/PHPMailer/src/PHPMailer.php';
require __DIR__ . '/PHPMailer/src/SMTP.php';
// If you installed via composer instead, replace the 3 lines above with:
// require __DIR__ . '/vendor/autoload.php';

// ── CONFIG — fill these in ────────────────────────────────────────────────────
$SMTP_HOST = 'smtp.hostinger.com';
$SMTP_USER = 'info@greenbitsolutions.in';
$SMTP_PASS = 'Mindjabs@1';
$SMTP_PORT = 465;
$SEND_TO   = 'info@greenbitsolutions.in';


$mail = new PHPMailer(true);
try {
    $mail->isSMTP();
    $mail->Host       = $SMTP_HOST;
    $mail->SMTPAuth   = true;
    $mail->Username   = $SMTP_USER;
    $mail->Password   = $SMTP_PASS;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS; // use ENCRYPTION_STARTTLS for port 587
    $mail->Port       = $SMTP_PORT;
    $mail->CharSet    = 'UTF-8';

    // From MUST be your own mailbox (SPF/DKIM), not the visitor's address.
    $mail->setFrom($SMTP_USER, 'GreenBit Website');
    $mail->addAddress($SEND_TO);
    $mail->addReplyTo($email, $name !== '' ? $name : $email); // so "Reply" goes to the visitor

    $mail->Subject = 'New enquiry from GreenBit website';
    $mail->Body =
        "Name: "    . ($name !== '' ? $name : '(not provided)') . "\n" .
        "Email: "   . $email . "\n\n" .
        "Message:\n" . $message . "\n";

    $mail->send();
    echo json_encode(['success' => true]);
} catch (Exception $e) {
    http_response_code(500);
    // Don't leak SMTP details to the browser; log instead.
    error_log('Mail error: ' . $mail->ErrorInfo);
    echo json_encode(['success' => false, 'message' => 'Could not send your message. Please email us directly.']);
}