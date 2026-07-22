<?php

declare(strict_types=1);

use PHPMailer\PHPMailer\Exception;
use PHPMailer\PHPMailer\PHPMailer;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status, bool $success, string $message): never
{
    http_response_code($status);

    echo json_encode(
        [
            'success' => $success,
            'message' => $message,
        ],
        JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE
    );

    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');

    respond(
        405,
        false,
        'Only POST requests are allowed.'
    );
}

require_once dirname(__DIR__) . '/vendor/autoload.php';

$configFile = '/etc/ads-ai/contact-smtp.php';

if (!is_file($configFile)) {
    error_log(
        'ADS AI contact form: SMTP configuration file not found.'
    );

    respond(
        500,
        false,
        'Email service is temporarily unavailable.'
    );
}

$config = require $configFile;

if (!is_array($config)) {
    error_log(
        'ADS AI contact form: Invalid SMTP configuration.'
    );

    respond(
        500,
        false,
        'Email service is temporarily unavailable.'
    );
}

session_start();

$lastSubmission = (int) ($_SESSION['contact_last_submission'] ?? 0);

if ($lastSubmission > 0 && (time() - $lastSubmission) < 30) {
    respond(
        429,
        false,
        'Please wait a few seconds before sending another enquiry.'
    );
}

$name = trim((string) ($_POST['name'] ?? ''));
$email = trim((string) ($_POST['email'] ?? ''));
$company = trim((string) ($_POST['company'] ?? ''));
$service = trim((string) ($_POST['service'] ?? ''));
$message = trim((string) ($_POST['message'] ?? ''));
$website = trim((string) ($_POST['website'] ?? ''));

if ($website !== '') {
    respond(
        200,
        true,
        'Thank you. Your enquiry has been sent successfully.'
    );
}

if ($name === '' || mb_strlen($name) > 100) {
    respond(
        422,
        false,
        'Please enter a valid full name.'
    );
}

if (
    $email === '' ||
    mb_strlen($email) > 150 ||
    filter_var($email, FILTER_VALIDATE_EMAIL) === false
) {
    respond(
        422,
        false,
        'Please enter a valid email address.'
    );
}

if (mb_strlen($company) > 150) {
    respond(
        422,
        false,
        'Company name is too long.'
    );
}

$allowedServices = [
    'AI Development',
    'ERP Development',
    'CRM Development',
    'AI Automation',
    'Hotel Booking',
    'Mobile Application',
    'SprintIQ',
];

if (!in_array($service, $allowedServices, true)) {
    respond(
        422,
        false,
        'Please select a valid service.'
    );
}

if (
    $message === '' ||
    mb_strlen($message) < 10 ||
    mb_strlen($message) > 3000
) {
    respond(
        422,
        false,
        'Please provide project details between 10 and 3000 characters.'
    );
}

$safeName = htmlspecialchars(
    $name,
    ENT_QUOTES | ENT_SUBSTITUTE,
    'UTF-8'
);

$safeEmail = htmlspecialchars(
    $email,
    ENT_QUOTES | ENT_SUBSTITUTE,
    'UTF-8'
);

$safeCompany = htmlspecialchars(
    $company !== '' ? $company : 'Not provided',
    ENT_QUOTES | ENT_SUBSTITUTE,
    'UTF-8'
);

$safeService = htmlspecialchars(
    $service,
    ENT_QUOTES | ENT_SUBSTITUTE,
    'UTF-8'
);

$safeMessage = nl2br(
    htmlspecialchars(
        $message,
        ENT_QUOTES | ENT_SUBSTITUTE,
        'UTF-8'
    )
);

$mail = new PHPMailer(true);

try {
    $mail->isSMTP();

    $mail->Host = (string) $config['host'];
    $mail->SMTPAuth = true;
    $mail->Username = (string) $config['username'];
    $mail->Password = (string) $config['password'];
    $mail->Port = (int) $config['port'];
    $mail->CharSet = 'UTF-8';

    $encryption = (string) ($config['encryption'] ?? 'ssl');

    if ($encryption === 'tls') {
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    } else {
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    }

    $mail->setFrom(
        (string) $config['from_email'],
        (string) $config['from_name']
    );

    $mail->addAddress(
        (string) $config['to_email'],
        (string) $config['to_name']
    );

    $mail->addReplyTo(
        $email,
        $name
    );

    $mail->isHTML(true);

    $mail->Subject = sprintf(
        'ADS AI Enquiry: %s — %s',
        $service,
        $name
    );

    $mail->Body = <<<HTML
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>ADS AI Website Enquiry</title>
</head>
<body style="margin:0;padding:24px;background:#f4f7fb;font-family:Arial,sans-serif;color:#172033;">
<div style="max-width:680px;margin:0 auto;background:#ffffff;border:1px solid #e3e8f0;border-radius:14px;overflow:hidden;">
<div style="padding:22px 28px;background:#111827;color:#ffffff;">
<h2 style="margin:0;font-size:22px;">New ADS AI Website Enquiry</h2>
</div>
<div style="padding:28px;">
<table style="width:100%;border-collapse:collapse;">
<tr>
<td style="padding:10px;border-bottom:1px solid #e3e8f0;"><strong>Name</strong></td>
<td style="padding:10px;border-bottom:1px solid #e3e8f0;">{$safeName}</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #e3e8f0;"><strong>Email</strong></td>
<td style="padding:10px;border-bottom:1px solid #e3e8f0;">{$safeEmail}</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #e3e8f0;"><strong>Company</strong></td>
<td style="padding:10px;border-bottom:1px solid #e3e8f0;">{$safeCompany}</td>
</tr>
<tr>
<td style="padding:10px;border-bottom:1px solid #e3e8f0;"><strong>Service</strong></td>
<td style="padding:10px;border-bottom:1px solid #e3e8f0;">{$safeService}</td>
</tr>
</table>

<h3 style="margin:26px 0 10px;">Project Details</h3>

<div style="padding:16px;background:#f8fafc;border-radius:10px;line-height:1.6;">
{$safeMessage}
</div>
</div>
</div>
</body>
</html>
HTML;

    $mail->AltBody =
        "New ADS AI Website Enquiry\n\n" .
        "Name: {$name}\n" .
        "Email: {$email}\n" .
        "Company: " . ($company !== '' ? $company : 'Not provided') . "\n" .
        "Service: {$service}\n\n" .
        "Project Details:\n{$message}";

    $mail->send();

    $_SESSION['contact_last_submission'] = time();

    respond(
        200,
        true,
        'Thank you. Your enquiry has been sent successfully.'
    );
} catch (Exception $exception) {
    error_log(
        'ADS AI contact email failed: ' . $mail->ErrorInfo
    );

    respond(
        500,
        false,
        'Unable to send your enquiry right now. Please try again shortly.'
    );
}
