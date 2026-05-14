# Haven Lawn Care Website

A Vite + React website for **Haven Lawn Care**, ready to upload to GitHub and deploy on Vercel.

## What is included

- One-page lawn care marketing website
- Toronto-area business positioning
- Phone number set to **647-204-4200**
- Quote request form
- Vercel serverless function at `api/quote.js`
- SMS lead notifications powered by Twilio
- Tailwind CSS styling

## Local setup

```bash
npm install
npm run dev
```

Open the local URL shown in Terminal.

## Deploy to GitHub + Vercel

1. Upload this folder to a new GitHub repository.
2. In Vercel, choose **Add New Project** and import the GitHub repo.
3. Vercel should detect Vite automatically.
4. Add the environment variables below in Vercel:
   - `TWILIO_ACCOUNT_SID`
   - `TWILIO_AUTH_TOKEN`
   - `TWILIO_PHONE_NUMBER`
   - `QUOTE_TO_PHONE_NUMBER` = `+16472044200`
5. Deploy.

## Twilio notes

The quote form sends you an SMS when a visitor submits the website form.

You will need:
- A Twilio account
- An SMS-capable Twilio phone number
- Your Twilio Account SID and Auth Token

If using a Twilio trial account, your receiving number may need to be verified in Twilio before the texts will arrive.

## Environment variable example

Copy `.env.example` into Vercel's Environment Variables area and replace the placeholder values.

```env
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=+1xxxxxxxxxx
QUOTE_TO_PHONE_NUMBER=+16472044200
```

## Testing the SMS form

The `/api/quote` function runs on Vercel. For the easiest real test:
1. Deploy the website.
2. Submit the quote form on the live Vercel URL.
3. Confirm that the SMS arrives at **647-204-4200**.

## Files you may want to edit later

- Main page content: `src/App.jsx`
- Styling basics: `src/index.css`
- SMS logic: `api/quote.js`
