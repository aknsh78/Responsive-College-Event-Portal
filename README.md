# Responsive College Event Portal

A simple, responsive website for **ABES Fest 2026**, the annual college fest at ABES Engineering College, Ghaziabad. Students can browse the events, look through the gallery, contact the fest team, and register for the events they want to join.

**Live website:** https://college-event-portal-t4ha.onrender.com

## About the project

I built this portal to give students one place to find everything about the fest instead of scattered posts and messages. It is a front-end only project made with plain HTML, CSS and JavaScript, so there is no framework to learn and nothing to install.

## Features

- Home page with a hero section and a navigation bar (Home, Events, Register Now, Gallery, Contact)
- Events section listing six events with short descriptions and dates
- Photo gallery with six event images
- Registration form that collects name, email, phone number, college, roll number, year, event and participation type (Individual or Team)
- JavaScript validation for the registration form, with alerts when something is wrong
- Contact section with the fest team's details and a contact form
- Responsive layout that adapts to different screen sizes

## Events

| Event | Date |
|-------|------|
| Hackathon | 15 January 2027 |
| Dance Battle | 16 January 2027 |
| Battle of Bands | 16 January 2027 |
| Photography | 17 January 2027 |
| Gaming Arena | 17 January 2027 |
| Art Competition | 18 January 2027 |

## Built with

- HTML5
- CSS3
- JavaScript (vanilla)
- Git and GitHub
- Render (static site hosting)

## Project structure

```
Responsive-College-Event-Portal/
|-- images/            # Logo and gallery images
|-- index.html         # Home page (events, gallery, contact)
|-- registration.html  # Registration page
|-- style.css          # Styles for the home page
|-- style1.css         # Styles for the registration page
|-- reg.js             # Registration form validation and handling
|-- contact.js         # Contact form handling
|-- README.md
```

## Running it locally

There is no build step, so getting started is quick.

1. Clone the repository:
   ```bash
   git clone https://github.com/aknsh78/Responsive-College-Event-Portal.git
   ```
2. Go into the folder:
   ```bash
   cd Responsive-College-Event-Portal
   ```
3. Open `index.html` in your browser. You can also use a tool like the VS Code Live Server extension if you want automatic reloading.

## How the forms work

**Registration form**

1. The submit handler stops the default page submission and reads the field values.
2. It checks the name, email format, 10-digit phone number, college name, roll number, year, event and participation type.
3. If something is invalid, an alert is shown and nothing is saved.
4. If everything is valid, the registration is added to an in-memory array, a success alert is shown and the form is reset.

**Contact form**

1. It checks that the name, email and message are not empty.
2. It shows a confirmation alert, logs the values to the browser console and resets the form.

## Deployment

The site is deployed on Render as a Static Site, directly from this repository.

- Branch: `main`
- Publish directory: repository root
- Build command: none

Pushing changes to the connected branch lets Render redeploy the updated files.

## Testing

I tested the project manually in the browser, both locally and after deployment. The checks covered page loading, navigation links, a valid registration, each of the validation messages (name, email, phone, college, roll number, year, event and participation type) and access through the Render URL. These are manual checks, not an automated test suite.

## Known limitations

- Registrations are stored only in a JavaScript array, so they are lost when the page is reloaded.
- The contact form does not send an email or save the message anywhere. It only shows a confirmation and logs to the console.
- There is no admin dashboard, login system, payment handling or backend API.

## Future improvements

- Connect the registration form to a backend and database for permanent storage
- Add an admin dashboard to view, search and manage registrations
- Send confirmation emails and receive contact messages through an email service
- Add server-side validation and data-protection measures
- Improve accessibility and test on more browsers and screen sizes

## Author

**Akansha Kukshal**
B.Tech CSE-11, ABES Engineering College, Ghaziabad
