# UGC.AI --- AI-Powered UGC Ad Generator

Create user-generated-content (UGC) style advertising assets for
products. UGC.AI provides a web interface for starting a project,
uploading product/model images, choosing an aspect ratio, exploring
community creations, and viewing subscription plans.

## Screenshots

### Home

The landing page introduces UGC.AI and its UGC creation workflow.

![UGC.AI Home](screenshots/home.png)

### Create In-Context Image

The creation page includes fields for a project name, product name,
optional product description, product image upload, model image upload,
and aspect-ratio selection.

![Create In-Context Image](screenshots/create-image.png)

### Community

The community page is intended to showcase creations made with UGC.AI.
The supplied screenshot shows the page heading and introductory text.

![Community](screenshots/community.png)

### Pricing Plans

The pricing page displays three plans:

  -------------------------------------------------------------------------
  Plan                     Price shown              Credits Other listed
                                                            features
  --------------- -------------------- -------------------- ---------------
  Free                             \$0      20 free credits Standard
                                                            quality, no
                                                            watermark,
                                                            slower
                                                            generation
                                                            speed, email
                                                            support

  Pro                        \$9/month   80 monthly credits HD quality, no
                                                            watermark,
                                                            video
                                                            generation,
                                                            priority
                                                            support

  Premium                   \$29/month  240 monthly credits FHD quality, no
                                                            watermark, fast
                                                            generation
                                                            speed, chat and
                                                            email support
  -------------------------------------------------------------------------

Plan prices and features are reproduced from the supplied project
screenshot and may change.

![Pricing Plans](screenshots/pricing.png)

## Features shown in the current UI

-   Landing page with navigation to Home, Create, Community, and Plans.
-   Create page with project and product information fields.
-   Product image and model image upload areas.
-   Portrait and landscape aspect-ratio options.
-   Community page for showcasing user creations.
-   Free, Pro, and Premium subscription plan presentation.

## Technology Stack

The project context indicates the following technologies and services
are used or planned:

-   **Frontend:** React, TypeScript, Vite
-   **Backend:** Node.js, Express, TypeScript
-   **Authentication:** Clerk
-   **Database:** PostgreSQL with Prisma
-   **AI integration:** Google Gemini API
-   **Billing/credits:** Clerk Billing and application credit balance

Update this list if your current implementation differs.

## Project Structure

The exact folder layout can vary. A typical layout for this project is:

``` text
UGC_Ad_generator/
├── client/                 # React + TypeScript frontend
│   ├── src/
│   └── package.json
├── server/                 # Express + TypeScript backend
│   ├── controllers/
│   ├── configs/
│   ├── routes/
│   └── package.json
├── screenshots/            # Screenshots used in this README
│   ├── home.png
│   ├── create-image.png
│   ├── community.png
│   └── pricing.png
├── README.md
└── .gitignore
```

## Getting Started

### 1. Clone the repository

``` bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd UGC_Ad_generator
```

### 2. Install frontend dependencies

``` bash
cd client
npm install
```

### 3. Install backend dependencies

Open another terminal:

``` bash
cd server
npm install
```

### 4. Configure environment variables

Create the appropriate `.env` file(s) in the backend and frontend
directories. Use the variable names expected by your current code.

Example backend `.env` placeholders:

``` env
PORT=5000
DATABASE_URL=your_postgresql_connection_string
CLERK_SECRET_KEY=your_clerk_secret_key
GEMINI_API_KEY=your_gemini_api_key
```

Example frontend `.env` placeholder:

``` env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
```

Do not commit real API keys, database passwords, Clerk secrets, or other
credentials. Add `.env` files to `.gitignore`. Never put backend secret
keys in frontend variables.

### 5. Start the application

Use the scripts defined in each `package.json`. Common Vite and Node
development commands are:

``` bash
# In client/
npm run dev
```

``` bash
# In server/
npm run dev
```

If your backend uses a different script (for example, `start` or
`build`), use the command defined in its `package.json`.

## Security Notes

-   Keep all secret API keys on the backend.
-   Do not upload `.env` files to GitHub.
-   Use environment variables for credentials.
-   Validate uploaded files and request payloads on the backend.
-   Verify webhook signatures before processing billing events.

## Screenshots Folder

The README references the following files. Keep the `screenshots/`
directory alongside this README when adding it to your repository:

``` text
screenshots/
├── home.png
├── create-image.png
├── community.png
└── pricing.png
```
## 👨‍💻 Author

**Prabhakar Pandey**

## 📄 License

This project is licensed under the [MIT License](./LICENSE).