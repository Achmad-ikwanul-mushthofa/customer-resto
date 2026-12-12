<p align="center">
  <img src="public/logo-restoinnApp.png" alt="RestoinApp logo" width="96">
</p>

<h1 align="center">RestoinApp · Customer App</h1>

<p align="center">
  Guests scan the QR code on their table, order from the menu, pay with Midtrans and follow their order.<br>
  <a href="https://customer-resto.vercel.app"><b>Open the live demo</b></a>
</p>

## Live demo

**https://customer-resto.vercel.app**

The app opens from a table QR code. To try it without a printed QR code:

1. Log in to the admin dashboard at https://restaurant-client-jet.vercel.app with `admin@restaurant.com` / `password123`.
2. Open **Tables**, show the QR code of a table and either scan it with your phone camera or download it.
3. If you downloaded it, open https://customer-resto.vercel.app and upload the QR image on the scan page.
4. Pick some menu items, check out and pay in the Midtrans sandbox, for example with the test card `4811 1111 1111 1114`, any future expiry date, CVV `123` and OTP `112233`.

Payments run on the Midtrans **sandbox**, so no real money is involved.

## RestoinApp repositories

I built RestoinApp on my own during the DumbWays Full-Stack Developer program. It is split into four repositories that share one REST API and one PostgreSQL database.

| Repository | Description |
| --- | --- |
| [restaurant-api](https://github.com/Achmad-ikwanul-mushthofa/restaurant-api) | REST API, database schema, payments and real-time events |
| [restaurant-client](https://github.com/Achmad-ikwanul-mushthofa/restaurant-client) | Web admin dashboard for owners and staff |
| **customer-resto** (this repo) | Customer app: scan the table QR code, order and pay |
| [restaurant-mobile-admin](https://github.com/Achmad-ikwanul-mushthofa/restaurant-mobile-admin) | Mobile POS app for cashiers (React Native, Expo) |

## Features

- **Scan the table:** the camera scanner reads the table QR code, or you can upload a photo of it. The table is checked with the API and a session starts for that table.
- **Menu:** browse by category, search, and see which items are available.
- **Cart and checkout:** adjust quantities and place the order.
- **Payment:** Midtrans Snap. The app opens the Midtrans payment page and comes back to a result page when payment is done.
- **Order tracking:** follow the order status from pending to served, view the invoice and see earlier orders from the same table.
- **Session handling:** when staff free the table, the session ends and the app goes back to the scan page.
- **Live updates:** listens to Socket.IO events from the API. When Socket.IO is off (`VITE_USE_SOCKET=false`, as on Vercel), the menu refreshes every 10 seconds and the session is checked every 5 seconds.

## Tech stack

React 19, TypeScript, Vite, Tailwind CSS 4, React Router 7, Axios, html5-qrcode, Socket.IO client, Midtrans Snap. Deployed on Vercel.

## Run it locally

Start the [restaurant-api](https://github.com/Achmad-ikwanul-mushthofa/restaurant-api) first, or point the app at the live API.

```bash
git clone https://github.com/Achmad-ikwanul-mushthofa/customer-resto.git
cd customer-resto
npm install
npm run dev    # http://localhost:5174
```

Without a `.env` file the app talks to `http://localhost:3000`. To change that, create `.env.local`:

```env
VITE_API_URL=http://localhost:3000
```

The camera scanner needs HTTPS or `localhost`. To test on a phone, use the deployed version or a tunnel with HTTPS.

### Environment variables

| Variable | Description |
| --- | --- |
| `VITE_API_URL` | API base URL without `/api`, for example `https://restaurant-api-ecru.vercel.app` |
| `VITE_SOCKET_URL` | Optional. Socket.IO server URL, defaults to `VITE_API_URL` |
| `VITE_USE_SOCKET` | Set to `false` when the API runs on a host without Socket.IO, such as Vercel |

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run the linter |

`vercel.json` rewrites every path to `index.html`, so links such as `/table/<token>` work on Vercel.

## Author

**Achmad Ikwanul Mushthofa**: [Portfolio](https://www.achmadikwanul.my.id) · [LinkedIn](https://www.linkedin.com/in/achmadikwanulmushthofa) · [GitHub](https://github.com/Achmad-ikwanul-mushthofa)
