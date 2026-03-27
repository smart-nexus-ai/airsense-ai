// src/app/api/contact/route.ts
import { NextResponse } from 'next/server';
// import { Resend } from 'resend';

// Configure your Resend client with your API key if you have one.
// const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Example Resend Integration (commented out until you set up process.env.RESEND_API_KEY)
    /*
    const { data, error } = await resend.emails.send({
      from: 'AirSense Contact <onboarding@resend.dev>',
      to: ['smartnexus.co@gmail.com'],
      subject: `AirSense Inquiry: ${subject} from ${name}`,
      text: `
        Name: ${name}
        Email: ${email}
        Subject: ${subject}
        Message: ${message}
      `,
    });

    if (error) {
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
    }
    */

    // Simulate network delay for UI feedback
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Log the message output for dev purposes
    console.log(`[Contact Form Received] -> Name: ${name}, Email: ${email}, Subject: ${subject}`);

    return NextResponse.json(
      { success: true, message: 'Message recorded successfully.' },
      { status: 200 }
    );
  } catch (err) {
    console.error('Contact Form API Error:', err);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
