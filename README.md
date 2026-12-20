# ✨ InviLove – The Art of Inviting

<p align="center">Beautiful invitations. Meaningful moments. Unforgettable experiences.</p>

<p align="center">   A luxury digital invitation designer that transforms ordinary invitations into interactive experiences. </p>

<p align="center">   <img src="assets/bride-poster.jpg" alt="InviLove wedding invitation artwork" width="600"> </p>

---

## 💌 About InviLove

**InviLove** is a luxury digital invitation platform designed to make celebrations more personal, elegant and memorable.

Instead of sending an ordinary invitation card, InviLove allows users to create beautifully personalised digital invitations featuring animated envelopes, floral decorations, elegant typography and interactive opening experiences.

Recipients can open a digital envelope, break through the visual reveal and unfold their invitation using an animated golden cord or a simple tap.

From traditional Pakistani wedding ceremonies to birthdays, bridal showers, graduations and corporate gatherings, InviLove brings every occasion to life.

**The idea is simple: Don't just send an invitation. Create an experience.**

## ✨ Features

### 1. Interactive Digital Invitations

- Animated digital envelope opening experience.
- Interactive golden pull-cord reveal.
- Alternative tap-to-open interaction.
- Elegant floral decorations and ornamental details.
- Responsive recipient invitation pages.
- Four primary envelope choices, with additional decorative envelope styles available in the invitation renderer.

### 2. Multiple Occasions

Explore invitation collections designed for different celebrations.

| Occasion       | Collection           |
| -------------- | -------------------- |
| Dholki         | Dholki Green         |
| Mayun          | Mayun Yellow         |
| Mehndi         | Mehndi Garden        |
| Shadi          | Golden Shadi         |
| Walima         | Purple Walima        |
| Wedding        | Royal Romance        |
| Birthday       | Blush Celebration    |
| Engagement     | Golden Promise       |
| Anniversary    | Everlasting Rose     |
| Baby Shower    | Little Blossom       |
| Bridal Shower  | Blushing Bride       |
| Graduation     | The Achievement Edit |
| International  | Global Elegance      |
| Corporate Gala | Midnight Prestige    |

### 3. Personalised Invitation Designer

Create invitations with your own event information.

Customisation includes:

- Occasion and invitation theme.
- Bride, groom or celebrant names.
- Event heading.
- Date and time.
- Venue and address.
- Host information.
- Dress code.
- Personal invitation message.
- Floral and decorative arrangements.
- Envelope selection.
- Number of digital invitation copies.
- Golden cord or tap-to-open experience.

The live preview updates as you customise your invitation.

### 4. AI-Powered Invitation Writing

Writing the perfect invitation message can be difficult.

InviLove integrates the **Groq API** to generate elegant, personalised invitation messages.

The AI writing feature considers available information such as:

- Occasion.
- Names.
- Date and time.
- Venue.
- Host information.

The generated message is designed to be warm, concise, elegant and culturally respectful.

**AI integration:** Groq API
**Default model:** `llama-3.3-70b-versatile`

The API key is handled on the server side and is not embedded in frontend JavaScript.

### 5. Downloadable Invitation Packages

Users can download their completed invitations in two formats:

- **Standalone HTML:** A single interactive invitation page.
- **ZIP package:** A complete digital invitation package.

The ZIP package contains:

```text
InviLove-Invitation-Package.zip
│
├── index.html
├── invitation-details.json
├── README.txt
│
└── cards/
    ├── invitation-01.html
    ├── invitation-02.html
    └── invitation-03.html
```

The number of HTML copies depends on the selected card quantity.

Each invitation page contains its own styling and interactive envelope experience.

### 6. Shareable Invitation Links

Create a shareable invitation URL directly from the invitation designer.

Recipients can:

1. Open the invitation link.
2. View the digital envelope.
3. Open the envelope.
4. Pull the golden cord or tap to reveal the invitation.
5. Read the personalised event details.

Invitation data is encoded into the URL fragment, allowing the recipient experience to work without retrieving invitation records from a database.

### 7. My Gallery

Keep your invitation designs organised in one place.

My Gallery provides:

- Save invitations.
- Reopen and customise saved designs.
- Download previously created invitations.
- Generate shareable links.
- Remove saved invitations.
- Export a JSON gallery backup.

Gallery information is stored locally in the browser using LocalStorage. Up to 50 saved invitations are retained by the application.

### 8. Elegant User Experience

- Luxury-inspired visual design.
- Floral animations and decorative elements.
- Interactive homepage entrance.
- Animated invitation transitions.
- Optional background music using Web Audio API.
- Responsive layouts.
- Custom envelope designs and colour palettes.

---

## 🛠️ Technology Stack

InviLove uses a lightweight web architecture without requiring a frontend framework.

| Technology         | Purpose                                    |
| ------------------ | ------------------------------------------ |
| HTML5              | Application structure                      |
| CSS3               | Styling, animations and responsive layouts |
| JavaScript         | Application logic and interactions         |
| Node.js            | Local server runtime                       |
| Express.js         | Local backend API                          |
| Groq API           | AI-powered invitation writing              |
| Cloudflare Workers | Serverless deployment                      |
| LocalStorage       | Browser-based gallery storage              |
| Web Audio API      | Optional background music                  |

### Architecture

```mermaid
flowchart TD
    A["User"] --> B["InviLove Frontend"]
    B --> C["Invitation Designer"]
    C --> D["Live Preview"]
    C --> E["Download HTML / ZIP"]
    C --> F["Shareable Invitation"]
    C --> G["My Gallery"]
    C --> H["AI Writing Request"]
    H --> I["Backend API"]
    I --> J["Groq API"]
    J --> I
    I --> B
    K["Cloudflare Worker"] --> B
    K --> I
```

---

## 📁 Project Structure

```text
i-invilove/
│
├── assets/
│   ├── beach-bg.jpg
│   ├── beach-grill-gate.png
│   ├── bride-gate-poster.jpg
│   ├── bride-poster.jpg
│   ├── db-gate.mp4
│   └── db.mp4
│
├── functions/
│   └── api/
│       ├── generate.js
│       └── health.js
│
├── index.html
├── style.css
├── script.js
│
├── server.js
├── worker.js
├── wrangler.jsonc
│
├── package.json
├── README.md
├── README.txt
└── SUBMISSION-QUICKSTART.txt
```

### Important Files

| File                        | Description                                                 |
| --------------------------- | ----------------------------------------------------------- |
| `index.html`                | Main application interface                                  |
| `style.css`                 | Application styling and animations                          |
| `script.js`                 | Invitation designer, themes, gallery, sharing and downloads |
| `server.js`                 | Local Express server and AI API                             |
| `functions/api/generate.js` | Cloudflare AI generation endpoint                           |
| `functions/api/health.js`   | API health endpoint                                         |
| `worker.js`                 | Cloudflare Worker entry point                               |
| `wrangler.jsonc`            | Cloudflare deployment configuration                         |

---

## 🚀 Getting Started

### Prerequisites

Install the following:

- [Node.js](https://nodejs.org/) version 18 or later.
- [Git](https://git-scm.com/).
- A code editor such as [Visual Studio Code](https://code.visualstudio.com/).

### 1. Clone the Repository

```bash
git clone https://github.com/syedakamal308-githup/i-invilove.git

cd i-invilove
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=llama-3.3-70b-versatile
```

Obtain an API key from [Groq](https://console.groq.com/).

Never commit your `.env` file or expose your API key in frontend code.

### 4. Start the Application

```bash
npm start
```

Open your browser:

```text
http://localhost:3000
```

You can now explore the invitation designer and test the application locally.

---

## ☁️ Deployment

InviLove includes a Cloudflare Workers configuration.

The project uses:

- `worker.js` as the Worker entry point.
- `wrangler.jsonc` for deployment configuration.
- Cloudflare Assets for static website delivery.
- Cloudflare environment secrets for server-side AI configuration.

### Deploy to Cloudflare

Install or use Wrangler:

```bash
npx wrangler login
```

Configure the Groq API key as a Cloudflare secret:

```bash
npx wrangler secret put GROQ_API_KEY
```

Optionally configure the model:

```bash
npx wrangler secret put GROQ_MODEL
```

Deploy the application:

```bash
npx wrangler deploy
```

The Worker name is configured as `invilove4` in `wrangler.jsonc`.

**Deployment security:** Before deploying, configure the Cloudflare Assets ignore rules so private files such as `.env`, `.git`, `node_modules`, `server.js` and development-only documentation are not published as static assets. The current repository does not include a tracked `.assetsignore` file.

### Verify the API

After deployment, visit:

```text
https://YOUR-DOMAIN/api/health
```

Expected response:

```json
{
  "ok": true,
  "service": "InviLove",
  "aiConfigured": true
}
```

---

## 🔐 Privacy and Data Handling

InviLove is designed around a lightweight, browser-based invitation experience.

- Gallery designs are stored in the visitor's browser.
- Gallery information is not automatically synchronised between devices.
- JSON backup allows users to export their saved designs.
- Invitation links contain encoded invitation information in their URL fragments.
- The link encoding is not encryption. Anyone with the link may be able to read its invitation details.
- AI writing requests send the supplied invitation details to the Groq API through the backend.
- The Groq API key is stored server-side.

Avoid including sensitive personal information in invitations or shareable URLs.

---

## 📌 Important Notes

- InviLove creates digital invitations, not physical printed cards.
- Selecting multiple cards creates multiple downloadable HTML copies.
- No checkout, payment gateway or physical delivery functionality is included in this version.
- Shareable links require the website to be deployed on an accessible domain.
- LocalStorage data remains associated with the browser and device where it was saved.
- AI writing requires a correctly configured Groq API key and an available model.
- The application does not currently include a database or user authentication system.

---

## 🧪 Testing Checklist

Before publishing a deployment, verify the following:

- [ ] Homepage entrance animation.
- [ ] Occasion selection.
- [ ] Theme selection.
- [ ] Invitation form and live preview.
- [ ] Envelope customisation.
- [ ] Card quantity selection.
- [ ] AI invitation writing.
- [ ] Standalone HTML download.
- [ ] ZIP package download.
- [ ] Shareable invitation link.
- [ ] Recipient envelope interaction.
- [ ] Golden cord reveal.
- [ ] Save and reopen gallery invitations.
- [ ] Remove gallery invitations.
- [ ] Export gallery backup.
- [ ] API health endpoint.
- [ ] Mobile responsiveness.

---

## 🛣️ Future Improvements

Potential areas for future development:

- Cloud-based invitation storage.
- User accounts and authentication.
- More invitation templates and customisation options.
- Additional languages.
- Invitation RSVP functionality.
- Custom invitation domains.
- More AI-powered design assistance.
- Improved accessibility.
- Automated testing and performance optimisation.

---

## 🤝 Contributing

Contributions, suggestions and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Test your changes.
5. Submit a pull request with a clear description.

---

## 📄 License

No license is currently specified in this repository. All rights and reuse permissions should be clarified by the repository owner before distributing or modifying the project.

---

<p align="center">
&#x20; Made with love. Designed to make every invitation memorable.</p>

<p align="center">
&#x20; ✨ <strong>InviLove – The Art of Inviting</strong> ✨
</p>
