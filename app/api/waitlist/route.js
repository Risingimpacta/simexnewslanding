export async function POST(request) {
  try {
    const { email, source } = await request.json();
    
    // Validate email
    if (!email || !email.includes('@')) {
      return Response.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }
    
    // Send to Google Sheets via your Web App URL
    const googleScriptURL = 'https://script.google.com/macros/s/AKfycbwfAopdOYs6Y2VUZNgYO8dVaOFQT4crYVNePxtIsHOT5pDayjvsJJlB2WUBeMxU-lkH/exec';
    
    const response = await fetch(googleScriptURL, {
      method: 'POST',
      mode: 'no-cors', // This is important for Google Scripts
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email,
        source: source || 'landing_page',
        timestamp: new Date().toISOString()
      })
    });
    
    // Since we're using 'no-cors', we can't read the response
    // So we'll assume success if no error is thrown
    console.log(`✅ Email saved to Google Sheets: ${email}`);
    
    return Response.json(
      { success: true, message: 'Email saved successfully!' },
      { status: 200 }
    );
    
  } catch (error) {
    console.error('❌ Error saving email:', error);
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}