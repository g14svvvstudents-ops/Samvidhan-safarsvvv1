# Contact Form Setup Guide - Email Configuration

## 📧 Contact Form Setup Instructions

Aapka contact form ready hai! Ab bas apna email configure karna hai taaki form submissions aapko mil sakein.

### Option 1: PHP Mail (Recommended for Local Server)

**Jaruri:**
- PHP enabled hosting ya local server (XAMPP/WAMP/LAMP)
- Email setup with your hosting provider

**Steps:**

1. **contact-handler.php kholen** (c:\Users\shiva\OneDrive\Documents\minor project 1\contact-handler.php)

2. **Line 3 mein apna email dalein:**
   ```php
   $to = "your-email@example.com"; // ⚠️ APNA EMAIL IDHAR LIKHEN
   ```
   
   Example:
   ```php
   $to = "shiva@gmail.com";
   ```

3. **Apna website ko PHP-enabled server par upload karein:**
   - Hostinger
   - Bluehost
   - GoDaddy
   - Local server (XAMPP)

4. **Done!** Ab contact form submit karne se email mil jaayega.

---

### Option 2: Free Alternative - FormSubmit.co

Agar server nahi hai to ye method use karein:

1. **index.html mein form action badlen:**
   ```html
   <form class="contact-form" action="https://formsubmit.co/your-email@gmail.com" method="POST">
   ```
   
   (Apni email se replace karein)

2. **Form ke andar ye line add karein** (after opening form tag):
   ```html
   <input type="hidden" name="_captcha" value="false">
   <input type="hidden" name="_next" value="https://yourwebsite.com/thank-you.html">
   ```

---

### Option 3: Google Forms Integration

1. Google Forms se form banaye
2. embed code get karein
3. Contact section mein embed karein

---

## 📝 Features:

✅ **Naam, Email, Phone, Message** fields  
✅ **Beautiful responsive design** with Indian colors  
✅ **Auto-reply thank you page**  
✅ **HTML formatted emails**  
✅ **Error handling**  

---

## ✨ Testing (Local):

1. XAMPP/WAMP start karein
2. Project folder ko htdocs mein rakhen
3. http://localhost/project-folder/index.html kholen
4. Contact form submit karein
5. Check karein console error

---

## 📱 Email Formats:

### Incoming Email Subject:
```
New Contact Form Submission from [User Name]
```

### Email Contains:
- User ka Naam
- Email Address
- Phone Number
- Detailed Message
- Professional formatting

---

## 🔒 Security Tips:

- Email field validated hai
- HTML special characters escaped hain
- Spam protection ke options hain

---

## ⚠️ Common Issues:

**Q: Email nahi aa raha?**
- Contact-handler.php mein email galat hai (check karein)
- Hosting par mail configuration nahi hai
- Spam folder mein check karein

**Q: Form submit nahi ho raha?**
- PHP enabled nahi hai
- File path galat hai
- Server error log check karein

**Q: Mobile par form responsive nahi dikh raha?**
- CSS automatically responsive hai
- Browser cache clear karein

---

## 📞 For Support:

Agar kuch issue aaye to:
1. Email address check karein
2. PHP setup verify karein
3. hosting provider se contact karein

**Happy Coding! 🎉**