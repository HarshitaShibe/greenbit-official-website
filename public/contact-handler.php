<?php
/**
 * contact-handler.php
 * Upload this file to your Hostinger hPanel → File Manager → public_html/ (site root,
 * same level as index.html, NOT inside a build folder). The form posts to "/contact-handler.php".
 *
 * SETUP ON HOSTINGER:
 * 1. hPanel → Emails → create an email account on your domain, e.g. forms@yourdomain.com
 *    (this is the account that will SEND the email, and you'll get its password).
 * 2. Fill in SMTP_HOST / SMTP_USER / SMTP_PASS / TO_EMAIL below.
 *    SMTP_HOST is usually: smtp.hostinger.com (check hPanel → Emails → Connect Devices for the exact host).
 * 3. Upload PHPMailer (see note below) OR keep the built-in mail() fallback if you don't want PHPMailer.
 * 4. Set ALLOWED_ORIGIN to your live domain once it's deployed.
 */

// ── Config ──────────────────────────────────────────────────────────────────
define('SMTP_HOST', 'smtp.hostinger.com');
define('SMTP_PORT', 465);
define('SMTP_USER', 'info@greenbitsolutions.in');
define('SMTP_PASS', 'Mindjabs@1'); 
define('TO_EMAIL', 'info@greenbitsolutions.in');
define('ALLOWED_ORIGIN', '*');                  // tighten to 'https://yourdomain.com' once live


// ── CORS / method guard ───────────────────────────────────────────────────
header('Access-Control-Allow-Origin: ' . ALLOWED_ORIGIN);
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit;
}

// ── Helpers ─────────────────────────────────────────────────────────────────
function field($key, $default = '') {
    return isset($_POST[$key]) ? trim(strip_tags($_POST[$key])) : $default;
}

// ── Collect + validate ───────────────────────────────────────────────────
$firstName   = field('firstName');
$lastName    = field('lastName');
$email       = field('email');
$phone       = field('phone');
$organization= field('organization');
$website     = field('website');
$inquiryType = field('inquiryType');
$iAm         = field('iAm');
$interests   = field('interests');
$timeline    = field('timeline');
$subject     = field('subject');
$message     = field('message');
$updates     = isset($_POST['updates']) ? 'Yes' : 'No';

if (!$firstName || !$lastName || !$email || !$inquiryType || !$iAm || !$subject || !$message) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Please fill in all required fields.']);
    exit;
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Please enter a valid email address.']);
    exit;
}

// ── Optional attachment ──────────────────────────────────────────────────
$attachmentPath = null;
$attachmentName = null;
if (!empty($_FILES['attachment']['name'])) {
    $maxBytes = 8 * 1024 * 1024; // 8MB
    if ($_FILES['attachment']['size'] > $maxBytes) {
        http_response_code(422);
        echo json_encode(['success' => false, 'message' => 'Attachment must be under 8MB.']);
        exit;
    }
    $attachmentName = basename($_FILES['attachment']['name']);
    $uploadDir = __DIR__ . '/contact-uploads/';
    if (!is_dir($uploadDir)) mkdir($uploadDir, 0755, true);
    $attachmentPath = $uploadDir . time() . '_' . preg_replace('/[^A-Za-z0-9._-]/', '_', $attachmentName);
    move_uploaded_file($_FILES['attachment']['tmp_name'], $attachmentPath);
}

// ── Build email body ─────────────────────────────────────────────────────
$body = "New enquiry from the Greenbit Connect page\n\n"
      . "Name: $firstName $lastName\n"
      . "Email: $email\n"
      . "Phone: $phone\n"
      . "Organization: $organization\n"
      . "Website: $website\n"
      . "Inquiry Type: $inquiryType\n"
      . "I am a: $iAm\n"
      . "Areas of Interest: $interests\n"
      . "Project Timeline: $timeline\n"
      . "Subject: $subject\n\n"
      . "Message:\n$message\n\n"
      . "Wants product updates: $updates\n";

// ── Send via PHPMailer + SMTP if available, else fall back to mail() ────
$sent = false;
$phpMailerAutoload = __DIR__ . '/vendor/autoload.php'; // composer require phpmailer/phpmailer

if (file_exists($phpMailerAutoload)) {
    require $phpMailerAutoload;
    try {
        $mail = new PHPMailer\PHPMailer\PHPMailer(true);
        $mail->isSMTP();
        $mail->Host       = SMTP_HOST;
        $mail->SMTPAuth   = true;
        $mail->Username   = SMTP_USER;
        $mail->Password   = SMTP_PASS;
        $mail->SMTPSecure = SMTP_PORT === 465
            ? PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS
            : PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = SMTP_PORT;

        $mail->setFrom(SMTP_USER, 'Greenbit Website');
        $mail->addAddress(TO_EMAIL);
        $mail->addReplyTo($email, "$firstName $lastName");
        $mail->Subject = "[Connect Form] $subject";
        $mail->Body    = $body;

        if ($attachmentPath) {
            $mail->addAttachment($attachmentPath, $attachmentName);
        }

        $mail->send();
        $sent = true;
    } catch (Exception $e) {
        error_log('PHPMailer error: ' . $e->getMessage());
    }
} else {
    // Fallback: PHP's built-in mail() — works on Hostinger but is less reliable
    // for deliverability. Prefer installing PHPMailer (composer require phpmailer/phpmailer)
    // and uploading the vendor/ folder alongside this script.
    $headers = "From: " . SMTP_USER . "\r\nReply-To: $email\r\n";
    $sent = @mail(TO_EMAIL, "[Connect Form] $subject", $body, $headers);
}

if ($attachmentPath && file_exists($attachmentPath)) {
    @unlink($attachmentPath); // remove temp file after sending; drop this line if you want to keep uploads
}

if ($sent) {
    echo json_encode(['success' => true]);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'We could not send your message right now. Please email us directly.']);
}