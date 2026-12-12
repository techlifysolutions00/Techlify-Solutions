# Techlify Solutions website

Single-page company site built with React and Vite.

    npm install
    npm run dev      # local preview
    npm run build    # production files in dist/

## Contact form

The form emails enquiries through [Web3Forms](https://web3forms.com).

1. On web3forms.com, request an access key for the inbox that should receive enquiries.
2. In `src/content.js`, replace `[YOUR_WEB3FORMS_ACCESS_KEY]` with that key.
3. Send a test message from the site and check the inbox and spam folder.
4. Run `npm run build` and upload `dist/`.

Until the key is added, the form shows an error with the email and WhatsApp links.

Edit company details and services in `src/content.js`. Replace the [bracketed] placeholders
there before publishing. The About text is in `src/App.jsx`.
