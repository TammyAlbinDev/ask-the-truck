
# Ask the Kajun Cowboy Kitchen 🤠

An AI-powered food truck assistant built with HTML,
JavaScript, Tailwind CSS, Gemini AI, and a Render proxy.

## How it works

1. My website sends a question to my proxy-key server
   on Render using POST /chat.
2. The proxy adds my secret API key and sends the
   question to Gemini.
3. Gemini returns an answer to the proxy.
4. My website displays the answer.

## Where the key is

My Gemini API key is stored on Render as an environment
variable named GEMINI_API_KEY.

The secret key is not in my repository, website,
or browser.

I checked DevTools and searched my repository for
"AIza" before adding this README. No key was found.

## Features

- Tailwind CSS styling
- AI-powered answers
- Empty question validation
- Loading message
- Error handling
- Server-side API key storage

## Links

- Repository: https://github.com/tammyalbindev/ask-the-truck
- Live site: https://tammyalbindev.github.io/ask-the-truck/
- Proxy-key: https://proxy-key-lhu7.onrender.com/
