<?php
/**
 * feedback.php — گیرندهٔ فرم نظر کافه «به وقت هیچ»
 * برای هاست اشتراکی سی‌پنل (بدون Node.js):
 *   اعتبارسنجی ← ذخیره در فایل JSONL بیرون از وب‌روت (data_feedback/feedback.jsonl) ← ایمیل اختیاری
 * ایمیل اختیاری است: اگر فایل feedback-config.php کنار این فایل باشد و 'MAIL_TO' داشته باشد، ایمیل می‌رود؛
 * وگرنه فقط ذخیره می‌شود (همان رفتار فعلی سایت که خطای ایمیل ثبت نظر را خراب نمی‌کند).
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond(int $code, array $payload): void {
    http_response_code($code);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['error' => 'روش درخواست نامعتبر است']);
}

$raw  = file_get_contents('php://input');
$body = json_decode($raw, true);
if (!is_array($body)) {
    respond(400, ['error' => 'بدنه درخواست نامعتبر است']);
}

$name    = isset($body['name']) ? trim((string) $body['name']) : '';
$rating  = isset($body['rating']) ? (int) $body['rating'] : 0;
$type    = isset($body['type']) ? (string) $body['type'] : '';
$message = isset($body['message']) ? trim((string) $body['message']) : '';

$validTypes = ['نظر', 'پیشنهاد', 'انتقاد'];

if ($rating < 1 || $rating > 10) {
    respond(400, ['error' => 'امتیاز باید عددی بین ۱ تا ۱۰ باشد']);
}
if (!in_array($type, $validTypes, true)) {
    respond(400, ['error' => 'نوع پیام باید یکی از: نظر، پیشنهاد، انتقاد باشد']);
}
if ($message === '') {
    respond(400, ['error' => 'متن پیام الزامی است']);
}
if (mb_strlen($message) > 5000 || mb_strlen($name) > 100) {
    respond(400, ['error' => 'متن پیام خیلی طولانی است']);
}

// ذخیرهٔ داده‌ها — بیرون از پوشهٔ وب تا مستقیم باز نشود
$home    = realpath(__DIR__ . '/..') ?: dirname(__DIR__);
$dataDir = $home . '/data_feedback';

if (!is_dir($dataDir) && !@mkdir($dataDir, 0755, true)) {
    respond(500, ['error' => 'امکان ذخیرهٔ نظر وجود ندارد']);
}

$record = [
    'id'         => time(),
    'name'       => $name !== '' ? $name : null,
    'rating'     => $rating,
    'type'       => $type,
    'message'    => $message,
    'created_at' => gmdate('Y-m-d H:i:s'),
];

$line = json_encode($record, JSON_UNESCAPED_UNICODE) . "\n";
if (@file_put_contents($dataDir . '/feedback.jsonl', $line, FILE_APPEND | LOCK_EX) === false) {
    respond(500, ['error' => 'ثبت نظر ناموفق بود']);
}

// ایمیل — اختیاری، و خطای آن ثبت نظر را خراب نمی‌کند
$mailTo = null;
$cfg    = __DIR__ . '/feedback-config.php';
if (is_readable($cfg)) {
    $c = include $cfg;
    if (is_array($c) && !empty($c['MAIL_TO'])) {
        $mailTo = $c['MAIL_TO'];
    }
}

if ($mailTo) {
    $host    = preg_replace('/^www\./', '', $_SERVER['HTTP_HOST'] ?? 'localhost');
    $subject = '=?UTF-8?B?' . base64_encode('نظر تازه برای کافه «به وقت هیچ» — ' . $type) . '?=';
    $text    = "نوع: {$type}\n"
             . "امتیاز: {$rating} از ۱۰\n"
             . 'نام: ' . ($name !== '' ? $name : 'ناشناس') . "\n\n"
             . "پیام:\n{$message}\n\n"
             . "— کافه به وقت هیچ";
    $headers = "Content-Type: text/plain; charset=UTF-8\r\n"
             . 'From: no-reply@' . $host . "\r\n";
    @mail($mailTo, $subject, $text, $headers);
}

respond(200, ['ok' => true]);
