# MergeMates 

A platform where developers find project partners, hackathon teammates, and open-source collaborators based on tech stack and goals, instead of cold-DMing strangers.


## Features


- Signup, login, logout with JWT and cookies
- View and edit profile, change password
- Send, ignore, accept, and reject connection requests
- View your connections and received requests
- Feed of suggested developers with pagination

- GitHub OAuth with repos and top languages imported into your profile
- Smart matching that ranks the feed by shared tech stack and goals
- Match reasons on each card ("You both use React and Node")
- Forgot-password flow with an emailed reset link


- Emails with Amazon SES (welcome, reset link, request notifications)
- Scheduled cron jobs (daily digest, cleanup, premium reminders)
- Razorpay payments for premium membership
- Real-time chat between connections with Socket.io


## Tech Stack

- **Backend:** Node.js, Express
- **Database:** MongoDB (Mongoose), Redis
- **Auth:** JWT + cookies, GitHub OAuth
- **Real-time:** Socket.io
- **Email:** Amazon SES
- **Payments:** Razorpay
- **Frontend:** React *(coming soon)*
- **DevOps:** Docker, GitHub Actions

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- A MongoDB database (local or MongoDB Atlas)

### Installation

```bash
git clone https://github.com/manmoymondal/MergeMates.git
cd MergeMates
npm install
```

### Environment variables

Create a `.env` file in the root folder:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Later you'll also add keys for Amazon SES, Razorpay, GitHub OAuth, and Redis.

### Run the app

```bash
npm run dev
```


## API Reference

### authRouter

| Method | Endpoint                         | Description                         |
| ------ | -------------------------------- | ----------------------------------- |
| POST   | `/signup`                        | Create an account                   |
| POST   | `/login`                         | Log in                              |
| POST   | `/logout`                        | Log out                             |

### profileRouter

| Method | Endpoint                | Description                                  |
| ------ | ----------------------- | -------------------------------------------- |
| GET    | `/profile/view`         | View your profile                            |
| PATCH  | `/profile/edit`         | Edit your profile                            |
| PATCH  | `/profile/password`     | Change password (logged-in user)             |

### connectionRequestRouter

| Method | Endpoint                               | Description                                   |
| ------ | -------------------------------------- | --------------------------------------------- |
| POST   | `/request/send/:status/:toUserId`      | Send a request (`interested` / `ignored`)     |
| POST   | `/request/review/:status/:requestId`   | Review a request (`accepted` / `rejected`)    |

### userRouter

| Method | Endpoint            | Description                                                    |
| ------ | ------------------- | -------------------------------------------------------------- |
| GET    | `/connections`      | List your connections                                          |
| GET    | `/request/received` | List requests you've received                                  |
| GET    | `/feed`             | Suggested developers ranked by match score (`?page=1&limit=10`) |




## Demo

*Coming soon: live link, screenshots, and a demo GIF.*

## Author

**Manmoy Mondal**
[GitHub](https://github.com/manmoymondal)