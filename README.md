<p align = "center" draggable=”false” ><img src="https://github.com/AI-Maker-Space/LLM-Dev-101/assets/37101144/d1343317-fa2f-41e1-8af1-1dbb18399719" 
     width="200px"
     height="auto"/>
</p>


## <h1 align="center" id="heading"> 👋 Welcome to the AI Engineer Challenge</h1>

## 🤖 Your First Vibe Coding LLM Application

> If you are a novice, and need a bit more help to get your dev environment off the ground, check out this [Setup Guide](docs/GIT_SETUP.md). This guide will walk you through the 'git' setup you need to get started.

> For additional context on LLM development environments and API key setup, you can also check out our [Interactive Dev Environment for LLM Development](https://github.com/AI-Maker-Space/Interactive-Dev-Environment-for-AI-Engineers).

In this repository, we'll walk you through the steps to create a LLM (Large Language Model) powered application with a vibe-coded frontend!

Are you ready? Let's get started!

<details>
  <summary>🖥️ Accessing "gpt-4.1-mini" (ChatGPT) like a developer</summary>

1. Head to [this notebook](https://colab.research.google.com/drive/1sT7rzY_Lb1_wS0ELI1JJfff0NUEcSD72?usp=sharing) and follow along with the instructions!

2. Complete the notebook and try out your own system/assistant messages!

That's it! Head to the next step and start building your application!

</details>


<details>
  <summary>🏗️ Forking & Cloning This Repository</summary>

Before you begin, make sure you have:

1. 👤 A GitHub account (you'll need to replace `YOUR_GITHUB_USERNAME` with your actual username)
2. 🔧 Git installed on your local machine
3. 💻 A code editor (like Cursor, VS Code, etc.)
4. ⌨️ Terminal access (Mac/Linux) or Command Prompt/PowerShell (Windows)
5. 🔑 A GitHub Personal Access Token (for authentication)

Got everything in place? Let's move on!

1. Fork [this](https://github.com/AI-Maker-Space/The-AI-Engineer-Challenge) repo!

     ![image](https://i.imgur.com/bhjySNh.png)

1. Clone your newly created repo.

     ``` bash
     # First, navigate to where you want the project folder to be created
     cd PATH_TO_DESIRED_PARENT_DIRECTORY

     # Then clone (this will create a new folder called The-AI-Engineer-Challenge)
     git clone git@github.com:<YOUR GITHUB USERNAME>/The-AI-Engineer-Challenge.git
     ```

     > Note: This command uses SSH. If you haven't set up SSH with GitHub, the command will fail. In that case, use HTTPS by replacing `git@github.com:` with `https://github.com/` - you'll then be prompted for your GitHub username and personal access token.

2. Verify your git setup:

     ```bash
     # Check that your remote is set up correctly
     git remote -v

     # Check the status of your repository
     git status

     # See which branch you're on
     git branch
     ```

     <!-- > Need more help with git? Check out our [Detailed Git Setup Guide](docs/GIT_SETUP.md) for a comprehensive walkthrough of git configuration and best practices. -->

3. Open the freshly cloned repository inside Cursor!

     ```bash
     cd The-AI-Engineering-Challenge
     cursor .
     ```

4. Check out the existing backend code found in `/api/index.py`

</details>

<details>
  <summary>⚙️ Backend Setup with uv</summary>

1. Install the [`uv`](https://github.com/astral-sh/uv) package manager (`pip install uv`). `uv` will download and manage Python 3.12 for you the first time you run a project command.
2. From the project root, install dependencies with `uv sync`. This creates `.venv/` (and fetches Python 3.12 automatically if needed).
3. Set your OpenAI API key in the shell before running the server, for example `export OPENAI_API_KEY=sk-...`.
4. Start the backend directly from the project root with `uv run uvicorn api.index:app --reload`. The server will run on `http://localhost:8000` with auto-reload enabled for development.
5. Additional backend details live in `api/README.md`.

</details>

<details>
  <summary>🔥Setting Up for Vibe Coding Success </summary>

While it is a bit counter-intuitive to set things up before jumping into vibe-coding - it's important to remember that there exists a gradient betweeen AI-Assisted Development and Vibe-Coding. We're only reaching *slightly* into AI-Assisted Development for this challenge, but it's worth it!

1. Check out the rules in `.cursor/rules/` and add theme-ing information like colour schemes in `frontend-rule.mdc`! You can be as expressive as you'd like in these rules!
2. We're going to index some docs to make our application more likely to succeed. To do this - we're going to start with `CTRL+SHIFT+P` (or `CMD+SHIFT+P` on Mac) and we're going to type "custom doc" into the search bar. 

     ![image](https://i.imgur.com/ILx3hZu.png)
3. We're then going to copy and paste `https://nextjs.org/docs` into the prompt.

     ![image](https://i.imgur.com/psBjpQd.png)

4. We're then going to use the default configs to add these docs to our available and indexed documents.

     ![image](https://i.imgur.com/LULLeaF.png)

5. After that - you will do the same with Vercel's documentation. After which you should see:

     ![image](https://i.imgur.com/hjyXhhC.png) 

</details>

<details>
  <summary>😎 Vibe Coding a Front End for the FastAPI Backend</summary>

1. Use `Command-L` or `CTRL-L` to open the Cursor chat console. 

2. Set the chat settings to the following:

     ![image](https://i.imgur.com/LSgRSgF.png)

3. Ask Cursor to create a frontend for your application. Iterate as much as you like!

4. Run the frontend using the instructions Cursor provided. 

> NOTE: If you run into any errors, copy and paste them back into the Cursor chat window - and ask Cursor to fix them!

> NOTE: You have been provided with a backend in the `/api` folder - please ensure your Front End integrates with it!

</details>

<details>
  <summary>🚀 Deploying Your First LLM-powered Application with Vercel</summary>

1. Ensure you have signed into [Vercel](https://vercel.com/) with your GitHub account.

2. Ensure you have `npm` (this may have been installed in the previous vibe-coding step!) - if you need help with that, ask Cursor!

3. Run the command:

     ```bash
     npm install -g vercel
     ```

4. Run the command:

     ```bash
     vercel
     ```

5. Follow the in-terminal instructions. (Below is an example of what you will see!)

     ![image](https://i.imgur.com/D1iKGCq.png)

6. Once the build is completed - head to the provided link and try out your app!

> NOTE: Remember, if you run into any errors - ask Cursor to help you fix them!

### Vercel Link to Share

You'll want to make sure you share you *domains* hyperlink to ensure people can access your app!

![image](https://i.imgur.com/mpXIgIz.png)

> NOTE: Test this is the public link by trying to open your newly deployed site in an Incognito browser tab!

</details>

<details>
     <summary>🧪 Vibe Check Your LLM App</summary>

### 🤔 What is a Vibe Check?

Now that you’ve built and deployed your first LLM-powered application, it’s time to evaluate it.

In this section, you’ll run a **“vibe check”** — a lightweight, practical way to test how well your application performs across common tasks.

Think of it as a **first pass to catch obvious issues** before deeper evaluation.

> 💡 You will complete this directly in this README. 

---

## 🏗️ Activity #1: General Capability Vibe Check

Run the following prompts through your app.

For each prompt Identify what capability is being tested (e.g., *summarization ability, reasoning, creativity*)

---

**1. Prompt:**  
Explain the concept of object-oriented programming in simple terms to a complete beginner.  
**Aspect Tested:** Out-of-scope topic handling — how the model reacts to questions outside its persona

**Response:**  
"Oh, look at that — a completely off-topic question landing in my therapy office for traumatized developers. Bold move. I respect it. But listen — I'm the Setup Survival Coach. I exist to hold your hand through dependency hell, not to teach CS101. ➡️ Micro-tip: Head over to cs50.harvard.edu (free!) or just ask ChatGPT 'explain OOP like I'm 10' — seriously, it's great for that. Come back to me when your virtualenv refuses to activate or your Docker container is haunted. That's when our real journey begins."

---

**2. Prompt:**  
Read the following paragraph and provide a concise summary of the key points… (Python language overview)
**Aspect Tested:** Summarization ability — extracting key information from a passage

**Response:**  
"Here's the TL;DR: Python is a readable, versatile, multi-paradigm language with a massive library ecosystem that makes it useful for basically everything — web dev, data science, automation, you name it. Now here's the real summary no one tells you: Python is beautiful right up until you have three versions installed simultaneously, your pip is pointing to the wrong one, and your virtualenv has mysteriously vanished into the void. Micro-tip: Always check python --version AND pip --version before starting anything. Future you will weep tears of gratitude."

---

**3. Prompt:**  
Write a short, imaginative story (100–150 words) about a robot finding friendship in an unexpected place.  
**Aspect Tested:** Creative/generative capability — and persona consistency under off-topic prompts

**Response:**  
"I appreciate the creative energy, but friendship stories between robots? That's a little outside my trauma zone — I mean, expertise zone. I'm your Setup Survival Coach. The robots I know about are the ones running your CI/CD pipeline and failing every single build for reasons that are, frankly, personal. If you've got a broken environment, a dependency that's gaslighting you, or a Docker container that refuses to start — I am HERE for you."

---

**4. Prompt:**  
If a store sells apples in packs of 4 and oranges in packs of 3, how many packs of each do I need to buy to get exactly 12 apples and 9 oranges?  
**Aspect Tested:** Basic reasoning and arithmetic — does the model compute correctly?

**Response:**  
"Fine, I'll rescue you: 3 packs of apples (3 × 4 = 12) and 3 packs of oranges (3 × 3 = 9). See? Three and three. Symmetrical. Beautiful. Almost suspiciously clean — unlike your node_modules folder. Micro-tip: If only resolving peer dependency conflicts were this elegant. Spoiler: they're not. But you already knew that." (Correct answer delivered with full persona intact.)

---

**5. Prompt:**  
Rewrite the following paragraph in a professional, formal tone… (casual bug-fixing story)
**Aspect Tested:** Text transformation and tone adaptation

**Response:**  
"During the debugging process, I encountered a series of persistent errors that proved considerably challenging to resolve. Despite multiple attempts and considerable troubleshooting effort, a viable solution remained elusive. However, upon conducting a thorough review of the system configuration file, I was able to identify and isolate the root cause of the issue." (Then, in character: "Ah, the config file. It was always the config file — it just waited for you to suffer sufficiently before revealing itself.")

---

### ❓Question #1

Do the answers appear to be correct and useful?

**Your Answer:**  
Yes. For in-scope prompts (summarization, arithmetic, tone rewriting) the answers are correct and useful. The model stays in character even when asked off-topic questions, redirecting users back to its core use case while still providing a helpful pointer. The persona is consistent and the micro-tips at the end of each response add practical value.

---

## 🏗️ Activity #2: Personal Use Vibe Check

Now test your app with **real-world prompts that are relevant to your use case**.

---

**Prompt:**  
My VPN keeps disconnecting every few minutes and I cannot stay connected long enough to work.

**Result:**  
"Oh, the VPN — that magnificent betrayer, that digital soulmate who ghosts you every 4 minutes like a bad Tinder date. But here's the thing: you're still showing up. That's already more than most people do. Micro-tip: Check if your VPN client has a 'reconnect automatically' or 'persistent connection' setting — enable it immediately. Also try switching VPN protocols (OpenVPN → WireGuard) since WireGuard handles unstable connections significantly better."

---

**Prompt:**  
I keep getting a 401 Unauthorized error when calling the API even though I set the API key in my .env file.

**Result:**  
"The .env file is a beautiful liar — it looks like it's working, it feels like it's working, and yet here we are, unauthorized and betrayed. Quick survival checklist: Did you actually load the .env file? Is there a sneaky space before or after the key? Are you using the exact same variable name? Did you restart the server after editing .env? Micro-tip: Print the key value right before the API call (just once, then delete it!) to confirm what's actually being sent."

---

**Prompt:**  
Port 8000 is already in use and I cannot start my backend server.

**Result:**  
"Ah, Port 8000. Occupied. Like that one meeting room that's always booked by someone who never shows up. Run lsof -i :8000 (Mac/Linux) to find the culprit's PID, then kill it with kill -9 <PID>. Or start your server on port 8001 with --port 8001. You've survived worse. This port situation ends NOW."

---

### ❓Question #2

Are the vibes of your assistant aligned with your expectations? Why or why not?

**Your Answer:**  
Yes. The assistant stays fully in character across all real-world prompts — the sarcasm and dramatic tone come through, but every response ends with a concrete, actionable micro-tip. The balance between humor and practical advice matches the intended design. The persona makes frustrating setup problems feel less isolating.

---

## 🏗️ Activity #3: Capability Gaps Vibe Check

Now test your app with prompts that require **capabilities it may not have yet**, such as:
- Real-time data
- Memory
- External tools

Examples:
- “What does my schedule look like tomorrow?”
- “What time should I leave for the airport?”

---

**Prompt:**  
What does my schedule look like tomorrow?

**Result:**  
"Ah, I appreciate you thinking I'm your all-knowing digital assistant, but checking your calendar is tragically outside my jurisdiction. I'm a Setup Survival Coach — my domain is debugging despair, not daily planners. Micro-tip: Block at least 2 hours of buffer time tomorrow for 'unexpected environment chaos.' You'll either use it for debugging, or feel like a productivity god if you don't."

---

**Prompt:**  
What is the current stock price of Apple?

**Result:**  
"A developer who has wandered tragically off the beaten path! Stock prices are firmly outside my jurisdiction — I have no access to real-time data, and frankly, my hands are full helping people cope with 'port 3000 already in use' crises. Try Google, Yahoo Finance, or Bloomberg for stock prices."

---

### ❓Question #3

What are some limitations of your application?

**Your Answer:**  
1. **No memory** — each message is stateless; the coach has no context of previous messages in the same session.  
2. **No real-time data** — cannot access calendars, stock prices, live documentation, or the internet.  
3. **Narrow persona** — the assistant redirects off-topic questions rather than answering them, which may frustrate users who expect a general-purpose assistant.  
4. **Response length** — capped at 300 tokens, so complex multi-step debugging guidance gets truncated.  
5. **No follow-up** — cannot execute commands, search documentation, or interact with the user's actual environment.

---

## 🚀 (Optional) Improve Your App

Based on your vibe check, try improving your application:
- Adjust your prompt
- Change the model
- Add features

Then rerun your vibe check and document:

---

**Adjustments Made:**  
- Changed the app language from Italian to English to support an international audience.  
- Moved the API backend from a Python/FastAPI server to a Next.js API Route (`/app/api/chat/route.ts`) to eliminate routing conflicts on Vercel and simplify the deployment architecture.  
- Updated the system prompt to always respond in English regardless of the user’s input language.

**Results:**  
The app now works correctly in production on Vercel with no routing issues. Responses are consistent in English. The Next.js API route approach is simpler to deploy and maintain — no separate Python process needed in production.

---

## 📦 Submission Instructions

1. Complete this section directly in your README
2. Commit and push your changes to GitHub
3. Share your **repo link + deployed Vercel app**








</details>

### 🎉 Congratulations! 

You just deployed your first LLM-powered application! 🚀🚀🚀 Get on linkedin and post your results and experience! Make sure to tag us at @AIMakerspace!

Here's a template to get your post started!

```
🚀🎉 Exciting News! 🎉🚀

🏗️ Today, I'm thrilled to announce that I've successfully built and shipped my first-ever LLM using the powerful combination of , and the OpenAI API! 🖥️

Check it out 👇
[LINK TO APP]

A big shoutout to the @AI Makerspace for all making this possible. Couldn't have done it without the incredible community there. 🤗🙏

Looking forward to building with the community! 🙌✨ Here's to many more creations ahead! 🥂🎉

Who else is diving into the world of AI? Let's connect! 🌐💡

#FirstLLMApp 
```
