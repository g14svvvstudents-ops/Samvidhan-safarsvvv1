<?php
// Contact Form Email Handler
// Update the email address below to receive submissions

$to = "your-email@example.com"; // ⚠️ APNA EMAIL IDHAR LIKHEN

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Collect form data
    $name = htmlspecialchars(trim($_POST["name"]));
    $email = htmlspecialchars(trim($_POST["email"]));
    $phone = htmlspecialchars(trim($_POST["phone"]));
    $message = htmlspecialchars(trim($_POST["message"]));
    
    // Validate email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo "Error: Invalid email address";
        exit;
    }
    
    // Prepare email content
    $subject = "New Contact Form Submission from " . $name;
    $body = "
    <html>
    <head>
        <style>
            body { font-family: Arial, sans-serif; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #FF9933; color: white; padding: 15px; border-radius: 5px; }
            .content { background: #f8f9fa; padding: 20px; margin-top: 15px; border-radius: 5px; }
            .field { margin-bottom: 15px; }
            .label { font-weight: bold; color: #1a237e; }
            .value { color: #2c3e50; margin-top: 5px; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h2>🇮🇳 New Contact Form Message</h2>
            </div>
            <div class='content'>
                <div class='field'>
                    <div class='label'>Name:</div>
                    <div class='value'>$name</div>
                </div>
                
                <div class='field'>
                    <div class='label'>Email:</div>
                    <div class='value'><a href='mailto:$email'>$email</a></div>
                </div>
                
                <div class='field'>
                    <div class='label'>Phone:</div>
                    <div class='value'>$phone</div>
                </div>
                
                <div class='field'>
                    <div class='label'>Message:</div>
                    <div class='value'>" . nl2br($message) . "</div>
                </div>
                
                <hr>
                <p style='font-size: 12px; color: #999;'>
                    This message was sent from the Contact Form. 
                    <br>Please reply directly or contact through the website.
                </p>
            </div>
        </div>
    </body>
    </html>
    ";
    
    // Email headers
    $headers = "MIME-Version: 1.0" . "\r\n";
    $headers .= "Content-type: text/html; charset=UTF-8" . "\r\n";
    $headers .= "From: <" . $email . ">" . "\r\n";
    $headers .= "Reply-To: " . $email . "\r\n";
    
    // Send email
    if (mail($to, $subject, $body, $headers)) {
        // Redirect to success page
        header("Location: thank-you.html");
        exit;
    } else {
        echo "Error: Email could not be sent. Please try again later.";
    }
}
?>
