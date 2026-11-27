# Project log

Keep this up to date as you go — a few lines per work session is enough. It's much harder to reconstruct at the end.

**Team name:** Kate Murphy
**Startup name:** To My Future Self
**Live site link:**https://didactic-fiesta-vpw4vjqrpjrgh4vj-3002.app.github.dev/

---

## Work sessions

Copy this block for each session.

### Session 1— November 26  — driver: [Kate]

- **Goal for this session: Try to make my idea into a real website
- **Key prompts we gave Copilot** (paste the important ones):
  1.Create me a website that can be used as a time capsule. Make it so that users can write letters, journals and save pictures. Each letter can be set so that is won't unlock until a certain date.
  2.Create seperate pages for journlas, letters and for pictures
- **What worked: Both prompts worked fairly well. My Copilot created my website with all the initial features that I wanted as well as created seperate pages for the different functions.
- **What broke, and how we fixed it: I was unable to save some of my letters properly so I used ai to help with what to tell my copilot to do to fix this mistake. I typed this into my copilot: The letters I type into my website are not saving properly. "Please troubleshoot the issue and fix it so that the text I enter is saved correctly and remains there when I refresh the page or reopen the website. Make sure the save functionality works reliably, that the letters are saved in the correct order, and that no text disappears or gets overwritten unexpectedly. Check the JavaScript, saving mechanism, and local storage if applicable. Please make the necessary changes directly to my code". After this I had no issues
- **Committed?** yes  — commit message: Save 1
### Session 2— November 26 — driver: [Kate]

- **Goal for this session: Make it so that users can add pictures and videos into their letters and journals.
- **Key prompts we gave Copilot** (paste the important ones):
  1. Make it so that users can add photos into their letters and journals
  2. Still keep a seperate page for pictures so that users can make photo albums
- **What worked: Both prompts worked well. Copliot made it so that users could add photos to their letters and journals. This is a nice feature so users can see pictures from specific dates to go along with the letters. As well, I wanted to make 
- **What broke, and how we fixed it: nothing broke
- **Committed?** yes  — commit message: save 2

### Session 3 - November 26 - driver: Kate
- Goal of this session: Make it so that users are able to share letters with family and friends
- Key Prompts: 
1. Make it so that users are able to add friends and family on the site
2. Make sure only letters shared can be accessed by friends on the site
- What worked: The prompts worked fairly well, theres a spot on the page where you can write for special occasions to family members and they cannot open until that date.
- what broke, and how we fixed it: Copilot added some unwanted details in, I didn't like them so i told it to remove.
- Committed? yes- commit message: save changed

### Session 4 - November 26 - driver: Kate
Goal of this session: Make a seperate countdown page so that users can see if there are any letters upcoming that will be ready to open
- key prompts: 
1. create a seperate page for for a countdown
2. Add a timeline for visual appeal
- What worked: These were pretty straight foward and worked well
- What broke and how we fixed it: I didn't like how the timeline looked necessarily so I made a couple of changes to it
 - Committed? yes - commit message: save

 ### session 5 - November 26 - driver: Kate
 Goal of this session: Make the website more visably appealing
 - Key prompts:
 1. change the background to a baby blue and cream
 2. change the background to look like a starry night
 - What worked: Both worked, I just didn't like how the baby blue worked so I changed it to look like a sky
 - What broke and how we fixed it: Nothing broke, just quick changes to how the site looked
 - Committed? no
### Session 6 - November 26 - driver: Kate
Goal of this session: make the website more visually appealing
- Key prompts: 
1. add planets to the background
2. add shooting stars to the background
- What worked: both these commands worked, I liked how they looked on my website
- what broke and how we fixed it: nothing broke from these commands
- committed? no

---

## Things that broke (running list)

| Date | What went wrong | What we tried | What finally fixed it |
|November 26|Letters wouldn't save when tested|I tried putting in different prompts such as " Make it so that my letters will save" This was unsuccessful| I asked ChatGPT what would be a good prompt to send my copilot to fix this change and that is what worked.|


## What a real version would need

Everything we wanted but faked or left out — real logins, a real database, payments, security, moderation, an app, staff, etc. For each one, say **why** it's needed and roughly **how hard or expensive** you think it would be.

| Feature we faked or skipped | Why a real company would need it | How hard / expensive? |

|Real user accounts and passwords | Users need secure accounts to access their time capsules from different devices and ensure their letters remain private.| Medium: use an authentication service like Supabase or Firebase.|

|Security and Privacy| Letters contain personal memories and private information. A real company needs encryption, secure logins, backups, and protection against unauthorized access.|High: requires security measures, testing, and ongoing maintenance|

|Customer Support | Users may lose access to accounts, experience problems with letters not saving, or need help recovering their time capsules.| Medium: requires support staff, a help centre, and a system for handling customer issues.| 

| Shared cloud database| Letters are currently saved locally or simulated. A real company needs a cloud database so letters are permanently saved and accessible across devices.| Medium: a hosted database and developer to connect it to the website.|

|Email Notifications| Users need to receive emails reminding them when their time capsules are ready to open or when important dates are approaching.|Low–Medium: use an email service to automatically send notifications.|

|Mobile app| Many users would want to create, read, and manage their time capsules conveniently from their phones.| High: requires developers to build and maintain an iOS and Android app.|

|Payment System| A real company might charge users for premium features, extra storage, or additional time capsules.| Medium–High: requires a payment service like Stripe and ongoing transaction fees.|


## Reflection (fill in at the end)

What surprised me most about building software with AI was how quickly it could turn my ideas into an actual website. I was surprised by how much AI could do without needing advanced coding skills or experience. The easiest part was designing the website, adding features, and making changes because I could simply explain what I wanted, and AI would generate the code for me. It made the process much faster and allowed me to experiment with different ideas without having to figure out how to code everything myself.

The hardest part was getting certain features to work properly, especially saving letters and making sure information stayed saved when refreshing the website. I also found that sometimes AI would misunderstand my instructions or generate code that did not work the way I expected. I think this is because AI can generate code quickly, but it does not always understand exactly how I want everything to function. I learned that building software involves more than just making a website look good. It also requires making sure the features work properly, information is stored securely, and users can actually rely on the website.

If a competitor had access to the same AI tools, I think they could probably create a similar version of my website in about 1–3 days. AI makes it much easier to generate code, design layouts, and add features without spending as much time learning programming. However, creating a fully functioning website with secure user accounts, a database, and reliable cloud operations would take considerably longer, possibly several weeks. They would also need to test the website and fix problems to make sure everything worked properly.

Overall, this project showed me that AI makes it much easier and faster for people to turn ideas into real products. However, it also means that competitors can recreate similar ideas more easily. Because of this, a company needs to stand out through unique features, creative design, customer experience, and reliability rather than relying on just having a good idea. I also learned that AI is a useful tool, but human input is still important for making decisions, identifying problems, and ensuring the final product works as intended.
